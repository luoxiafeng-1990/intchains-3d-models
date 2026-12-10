# Viplite (`viplite-9200o`) 全栈源码深度指南：从 Makefile 构建到业务流与驱动架构

> **代码基线**：`/home/ubuntu/intchains/test/packages/viplite-9200o`（Package 版本 `VIPLITE_9200O_VERSION = v2.8.2`）
> **全仓库规模实测**：`550` 个文件（`115` 个 `.c`、`90` 个 `.cc/.cpp`、`198` 个 `.h/.hpp`、`40` 个构建脚本 `Makefile`/`Kbuild`/`makefile.*`/`CMakeLists.txt`），共计 `620,088` 行。
> **三维交互入口**：配合 [viplite_3d.html](file:///home/ubuntu/intchains/test/packages/viplite-guide/viplite_3d.html)（以 `Q0 ~ Q5` 六个人类问题组织的 3D 交互效果图）食用，可先建立三维全局与闭环因果，再按本指南逐模块精读源码。

---

## 一、为什么先从 Makefile / 构建系统看懂 `viplite-9200o`？

直接点开 `vip_drv/` 或 `AcuityLLM_Runtime/` 容易迷失在几百个跨 OS/跨后端文件里。构建脚本精确回答了 **四个决定代码命运的问题**：
1. 真正参与 EA6530/TPS Linux 平台编译的文件是哪些？（排除 NuttX / FreeRTOS / MCDM / 20 个无关厂商的 `vendor/*` 文件）
2. 编译产出几个 `.ko`、几个 `.so`、几个可执行文件，它们谁依赖谁？
3. 顶层宏开关（如 `ENABLE_40BITVA=1`、`ENABLE_LLM=1`、`VENDOR_NAME=tps`）如何在编译期裁剪或开启关键业务逻辑？
4. 内核驱动里的硬件配置究竟走 `vendor/tps/` 还是 `vendor/intchain/`？

### 1.1 顶层总控开关：[viplite-9200o.mk](file:///home/ubuntu/intchains/test/packages/viplite-9200o/viplite-9200o.mk) & [makefile.linux](file:///home/ubuntu/intchains/test/packages/viplite-9200o/makefile.linux)

Buildroot 包脚本 `viplite-9200o.mk` 向顶层 `makefile.linux` 注入了核心构建参数（实测第 28-44 行）：

| 构建变量 | 当前取值 | 对源码产生的实际影响 |
|---|---|---|
| `BUILDTYPE` | `release` | 与 `DEBUG=0` 共同决定输出目录 `OBJ_DIR=bin_r`、关闭逐条 verbose 日志 |
| `USE_LINUX_PLATFORM_DEVICE` | `1` | 启用 Linux `platform_driver`（DT 匹配 `.compatible = "tps,npu"`），屏蔽 PCIe 分支 |
| `VENDOR_NAME` | `tps` | **关键实测**：在 `vip_drv/src/Kbuild:59-67` 中选中 `vendor/tps/vip_drv_device_platform.c` 与 `vendor/tps/vip_drv_device_platform_config.h`（而不是 `vendor/intchain/`）；包含 Dual-Bus 配比调节、`regulator` 分核供电与 DT `memory-region` 解析 |
| `ENABLE_40BITVA` | `1` | 定义 `vpmdENABLE_MMU=1` + `vpmdENABLE_40BITVA=1`，启用 `MTLB -> STLB -> 4KB/64KB Page` 二级页表与 NBG 40-bit 运行时地址 Patch |
| `ENABLE_LLM` | `1` | 把 `nbg_linker/llm/{nbg_llm.c, nbg_llm_task.c}` 编入 `libNBGlinker.so`，供 `AcuityLLM_Runtime` 调用多模型 task 链接与 `lm_head` 量化元数据查询 |
| `AUTO_CORRECT_CONFLICTS` | `1` | 若宏组合出现冲突，在 `vip_lite_config.h` 编译期自动修正而不是报错 |
| `CPU_TYPE` | `c920` | 针对玄铁 C920 架构（在非 Ubuntu 22 宿主配置下加 `-mtune=c920`） |

### 1.2 构建有向无环图（Build DAG）与最终产物

```text
[Buildroot: viplite-9200o.mk]
  │
  ├──(1) make -f makefile.linux install
  │     ├── vip_drv/src/Kbuild (+ vendor/tps/)  ──▶ vipcore.ko          (内核态平台/cdev驱动，/dev/vipcore)
  │     ├── vip_hal/src/makefile.linux          ──▶ libVIPhal.so        (用户态 OS/ioctl/cache 封装)
  │     └── nbg_linker/makefile.linux           ──▶ libNBGlinker.so     (NBGv2 解析/分段/Patch/Group/LLM-Task)
  │           └── (+ nbg_fmt/*.c + nbg_linker/llm/*.c)
  │
  ├──(2) 独立工具与可选固件加载器
  │     ├── vpm_run/makefile.linux              ──▶ vpm_run             (标准 CV/多模型 NBG 验证工具)
  │     ├── vpm_init/makefile.linux             ──▶ vpm_init            (快速触发内核 INIT 初始化小工具)
  │     ├── ebf_loader/makefile.ebfloaderlinux  ──▶ libEBFloader.so / ebf_main (EBF 大网络权重分块/按需加载器)
  │     └── nbg_linker/offline/makefile.linux   ──▶ 离线重定位/生成库     (配合 *_stub.c 在无 NPU 时离线处理)
  │
  └──(3) cmake (AcuityLLM_Runtime/CMakeLists.txt, C++17, Release)
        ├── third_party/ (cJSON + ICU 72.1 + 外部 eigen/stb/libjpeg-turbo/OpenNMT 引用)
        ├── tokenizer/ (acuity-llm-tokenizer) ─▶ + acuity-llm-tokenize / acuity-llm-detokenize
        ├── processor/ (processor + feature-extractor)
        └── src/backend/builtin/viplite_llm/vip_llm/
              ├── libvipllm.a + libviplite_llm.so ──▶ vpm-llm-run
              └── 整合并链入 ──▶ libacuityllm_rt.so
                    └── tools/ & examples/ ──▶ acuity-llm-{cli,asr-cli,image-cli,sd-cli,tts-cli}, acuityllm-example_*
```

> **构建细节诚实说明**：审阅 `AcuityLLM_Runtime/third_party/` 与 `tokenizer/third_party/` 可发现，本源码工作树中直接检出的第三方源码为 `third_party/cJSON/` 与 `tokenizer/third_party/icu/CMakeLists.txt`；而 `CMakeLists.txt` 中引用的 `eigen`、`stb`、`libjpeg-turbo` 与 `OpenNMT_Tokenizer` 需通过 `fetch_repocitory.sh` 或外部预置环境提供。

---

## 二、目录结构与核心源码文件作用全表

### 2.1 顶层公共契约层（`include/` 与 `common/`）

| 路径 | 核心文件 | 作用 |
|---|---|---|
| `include/nbg_linker/` | `vip_lite.h`, `vip_lite_common.h`, `vip_lite_llm.h`, `vip_lite_flexa.h`, `vip_lite_v1.h` | **对上层开放的 C API 契约**：标准 `vip_create_network` / `vip_prepare_network` / `vip_run_network` / `vip_run_group` 与 LLM 扩展 `vip_llm_*` 接口 |
| `common/` | `vip_lite_config.h`, `vip_lite_share.h`, `vip_lite_version.h`, `vip_feature_database.h`, `vipllm_feature_database.h` | 所有层的**公共宏配置中枢**（MMU 开关、并行/串行/异步模式、Power Off 超时、VIP 芯片 PID 特性表 `vip_chip_info[]` 与 `vipllm_chip_info[]`） |

### 2.2 NBG 二进制格式解析与链接运行时（`nbg_fmt/` + `nbg_linker/`）

| 路径 | 核心文件 | 作用 |
|---|---|---|
| `nbg_fmt/` | `nbg_fmt_v2.c`, `nbg_fmt_v1.c`, `nbg_fmt_util.c`, `nbg_fmt_maker_v2.c`, `inc/nbg_fmt_descriptor.h` | 读取 `.nb` 文件头（魔数 `'VPMN'`、版本、目标 PID）与 16 张动态表，组装为纯数据结构 `nbg_fmt_descriptor_t` |
| `nbg_linker/` | `nbg_lk.c`, `nbg_lk_context.c`, `nbg_lk_network.c`, `nbg_lk_network_util.c`, `nbg_lk_buffer.c` | **CV 业务总控引擎**：网络生命周期管理（`create -> prepare -> set_input/output -> trigger/finish -> destroy`）、IO/State/Command buffer 40VA 运行时地址 Patch |
| `nbg_linker/` | `nbg_lk_coeff.c`, `nbg_lk_relocate.c`, `nbg_lk_group.c`, `nbg_lk_cpu.c`, `nbg_lk_user_cpu.c`, `nbg_lk_flexa.c`, `nbg_lk_nld.c`, `nbg_lk_npd.c`, `nbg_lk_ebf.c`, `nbg_lk_debug.c` | **高阶业务特性**：Coeff 权重头去重共享、`Group` 模式多 `.nb` 批处理、CPU 自定义算子回退钩子、Flexa DMA 流式联动、逐层 Dump (`nld`) 与性能分析 (`npd`) |
| `nbg_linker/llm/` | `nbg_llm.c`, `nbg_llm_task.c`, `nbg_llm.h`, `nbg_llm_task.h` | 为大模型 runtime 提供专属底层原语：`vip_llm_set_output` 动态地址重打补丁、多网络串联成单个 `vip_llm_create_task_t` 提交、查询 `"lm_head"` 解压缩系数排布信息 |
| `nbg_linker/offline/` | `vip_drv_mmu_stub.c`, `vip_hal_stub.c`, `vip_hal_context_stub.c` | 脱离真实硬件，在 PC 上通过 stub 对 `.nb` 进行预校验或重定位 |

### 2.3 用户态 HAL 与内核驱动（`vip_hal/` + `vip_drv/`）

| 路径 | 核心文件 | 作用 |
|---|---|---|
| `vip_hal/src/` | `vip_hal.c`, `vip_hal_hardware.c`, `vip_hal_heap.c`, `os/linux/vip_hal_os.c` | 薄用户态抽象层：打开 `/dev/vipcore`，把 alloc/lock_va/map/submit/wait/flush_cache 打包为 `ioctl` 调用 `vipdrv_interface_call` |
| `vip_drv/src/` | `vip_drv_interface.c` | **内核 28 路命令分发枢纽**：`VIPDRV_INTRFACE_INIT` .. `VIPDRV_INTRFACE_WRAP_VIDEO_MEMORY` |
| `vip_drv/src/` | `vip_drv_context.c`, `vip_drv_device.c`, `vip_drv_hardware.c`, `vip_drv_pm.c`, `vip_drv_debug.c`, `vip_drv_fusa.c` | 设备/物理核心拓扑管理、Wait-Link 指令环、`pm_fsm` 电源状态机（`NONE/IDLE/READY/RUN/OFF/SYS_SUSPEND`）与硬件挂死现场 dump |
| `vip_drv/src/memory/` | `vip_drv_mmu.c`, `vip_drv_video_memory.c`, `vip_drv_mem_allocator.c`, `vip_drv_mem_heap*.c` | **40-bit VA 二级页表 MMU (`MTLB -> STLB -> 4KB/64KB Page`)**、显存统一句柄 `vipdrv_video_memory_t` |
| `vip_drv/src/os/linux/allocator/` | `vip_drv_mem_allocator_array.h`, `*_heap_exclusive.c`, `*_heap_reserved.c`, `*_gfp.c`, `*_segment_continue.c`, `*_continue.c`, `*_cma.c`, `*_ion.c`, `*_wrap_*.c` | **11 种显存分配器实现**：包括连续预留独占堆 `heap-exclusive`、动态页 `dyn-gfp`/`dyn-64K/1M/16M-continue`、外部 `wrap-dma-buf`/`wrap-user-phy`/`wrap-user-mem` |
| `vip_drv/src/task/` | `vip_drv_task_parallel_sync.c`, `vip_drv_task_parallel_async.c`, `vip_drv_task_serial_sync.c`, `vip_drv_task_single.c`, `vip_drv_task_schedule.c` | 任务调度器实现（默认开启并行多线程 worker 模型：`vipdrv_task_submit` 入队唤醒 `vipdrv_task_daemon_thread_handle` 分派双核执行并等 IRQ） |
| `vip_drv/src/os/linux/` | `vip_drv_vipcore_device.c`, `vip_drv_vipcore_platform.c`, `vip_drv_os.c`, `vip_drv_os_debug.c`, **`vendor/tps/vip_drv_device_platform.c`** | Linux `miscdevice`(`/dev/vipcore`) + DT `of_device_id("tps,npu")` probe、reg/IRQ/memory-region 解析、Dual-Bus QoS、debugfs (`vip_info`/`vip_profile`) |

### 2.4 大模型与多模态运行时（`AcuityLLM_Runtime/`）

| 子目录 | 核心文件 / 类 | 作用 |
|---|---|---|
| `include/acuityllm/` + `src/` | `acuityllm_rt.h`, `acuityllm_runtime.cc`, `acuityllm_runtime_{text,image,asr,tts,sdxl}.cc` | 对外暴露统一的 C 句柄 `acuityllm_engine` 与五类业务入口（文本对话、图像理解 VLM、ASR 语音识别、TTS 语音合成、SDXL 文生图） |
| `src/backend/builtin/viplite_llm/` | `backend_viplite_llm.cc`, `test/vpm_llm_run.cc` | 桥接 AcuityLLM 抽象后端与 `vip_llm` 引擎 |
| `vip_llm/` | `vip_llm_init.cc`, `vip_llm_phase_initializer.cc`, `vip_llm_phase_info.cc` | **多阶段管线工厂 `PhaseInitializerFactory`**：依模型架构组装 `Encode / VitEncoder -> Prefill -> Decode -> AutoEncode/SdxlDenoise` |
| `vip_llm/` | `vip_llm_transformer_prefill.cc`, `vip_llm_transformer_decode.cc`, `vip_llm_kv_cache.cc` | **核心自回归调度**：动态桶切换（`decode_output_max_len`）、per-head 4KB 页动态 VA->PA KV 扩展、Sliding Window 环回、`conv_cache`/`recurrent_state` ping-pong 交换 |
| `vip_llm/` | `vip_llm_embedding_cpu.cc`, `vip_llm_rotary_embedding.cc`, `vip_llm_mask.cc`, `vip_llm_postprocess.cc`, `vip_llm_quant.cc` | **CPU 协同算子**：`tie_word_embeddings` 从 `"lm_head"` NBG 比特流直解 `PGQI4`/`PGQI8`/`FP16` embedding、1D/3D mRoPE、因果/交叉/局部注意掩码、Whisper 抑制 + TopK/TopP 采样 |
| `vip_llm/`（多模态专属） | `vip_llm_qwen2_5_vl.cc`, `vip_llm_qwen3_5_vl.cc`, `vip_llm_gemma3_multimodal.cc`, `vip_llm_openvla.cc`, `vip_llm_t5.cc`, `vip_llm_sdxl.cc`, `vip_llm_embedding_gemma.cc` | 各多模态家族在 NPU 阶段之间的张量拼接、2D ViT RoPE、CFG 双路文本特征切换与 Euler 调度 |
| `processor/` + `feature_extractor/` | `Processor`, `FastVlmProcessor`, `Gemma3Processor`, `InternVlProcessor`, `OpenvlaProcessor`, `OutettsProcessor`, `Qwen2_5VlProcessor`, `Qwen3ASRProcessor`, `SdxlProcessor`, `WhisperProcessor`, `WhisperFeatureExtractor`, `Qwen2vlImageProcessor` | Whisper/Qwen3-ASR Slaney-Mel STFT 声学特征、Qwen2.5-VL 9D patch 转置、InternVL 动态 448 图块分割、OuteTTS 音素/声码标签与 OpenVLA 7-DoF 动作反归一化 |
| `tokenizer/` | `TokenizerIntf`, `PretrainedTokenizerRust`, `PretrainedTokenizer`, `Qwen2Tokenizer`, `LlamaTokenizer`, `GemmaTokenizer`, `ChatGlmTokenizer`, `ClipTokenizer`, `CodeGenTokenizer`, `GraniteTokenizer`, `T5Tokenizer`, `WhisperTokenizer`, `TrieTree` | 支持 14 大模型家族的 C++ 统一分词器（BPE + SentencePiece + ICU Regex + 22 套内置 ChatTemplate） |

---

## 三、核心代码入口与完整业务/驱动闭环解析

### 3.1 入口 A：传统视觉 CV 业务入口（`ta-runtime` / `model-hub` / `vpm_run`）

当上层视觉服务（如 `model-hub/src/hal/ea65xx_runtime.cpp` 通过 `ta-runtime/src/ta-runtime-api.c` 的 `ta_runtime_load_model()`）或测试程序（`vpm_run/vpm_run.c` `main()`）运行一个 `.nb` 模型时：
1. **初始化**：`vip_init()` -> `viphal_init()` -> 打开 `/dev/vipcore` 并触发内核 `VIPDRV_INTRFACE_INIT` 与 `QUERY_DATABASE`。
2. **解析 `.nb`（NBG v2）**：`vip_create_network()` -> `nbg_fmt_read_header()` 解析 64 字节固定头 `'VPMN'` 与 16 个动态 section，填充 `nbg_fmt_descriptor_t`。
3. **准备与分段/填址**：`vip_prepare_network()` 是 `.nb` 业务逻辑心脏——它把算子拆成硬件 NPU Segment (`nn/tp/sh`) 与 CPU Segment 钩子；把恒定权重预加载到片上 `VIP-SRAM`；若共享权重则通过 `nbg_lk_coeff.c` 复用 `coeff_header`；再遍历 `nbg_desc_patch_t` 表，把指令流里的占位符动态修补（Patch）为实际的 **40-bit VA**！
4. **绑定输入输出与批处理执行**：
   - `vip_set_input()` / `vip_set_output()` -> 写入当前请求的 IO 地址与 Cache clean。
   - **单网执行**：`vip_trigger_network()` / `vip_run_network()` -> 经 `libVIPhal.so` 发起 `SUBMIT_TASK` + `WAIT_TASK` ioctl。
   - **Group 合批模式**（`vip_run_group`）：用 `vip_group_t` 把多个串联/并行的 `.nb` 组成一条提交链，大幅降低用户态/内核态切换次数。
   - **Mutex 内存池复用**（`vip_set_network(..., VIP_NETWORK_PROP_SET_MEMORY_POOL, ...)`）：让互斥执行的阶段共享同一块 `memory_pool` 显存，大幅削减 DDR 峰值占用。

### 3.2 入口 B：大模型与多模态业务入口（`AcuityLLM_Runtime` -> `vip_llm`）

当用户通过 `acuityllm_load_engine()`（或 CLI `acuity-llm-cli`, `vpm-llm-run`）加载 Qwen3 / Gemma3 / Whisper / Qwen2.5-VL / OuteTTS / SDXL 时，引擎不再把整张网编译成一个静态 `.nb`，而是采用 **“多 NBG 分相协同 + CPU 协处理”**：
1. **前处理链路**：原始文本 / JPG 图片 / WAV 音频先经过具体 `Processor` 与 `FeatureExtractor`（如 Whisper 400-point STFT + 128-bin Mel；InternVL 动态 1..12 块 `448x448` 切片），并与 `TokenizerIntf` + `chat_template` 合成为包含 `<image_pad>` / `<audio_pad>` 的整数 `token_ids`。
2. **多阶段工厂编排（`PhaseInitializerFactory::create`）**：按模型拓扑依次组装如 `VitEncoder` -> `Embedding` -> `Prefill` -> `Decode`（多 bucket 如 1024/2048/4096）-> `Postprocess`；多阶段间通过共享 `nbg_memory_pool` 与 `input_buffers <-> output_buffers` Ping-Pong 槽零拷贝接力。
3. **Weight-Tie CPU Embedding 直解（`vip_llm_embedding_cpu.cc`）**：当 `tie_word_embeddings=1` 时，CPU 直接向 `"lm_head"` NBG 查询 `VIP_LLM_NETWORK_PROP_LM_HEAD_COEF_INFO` 与解压缩元数据，在内存中直接读取按 Vivante NPU 多核交织排布的 `PGQI4`（4-bit 打包 + FP16 scale）/ `PGQI8` / `FP16` 权重，省去一整张 Embedding NBG 的显存和启动开销。
4. **Prefill 与 Decode 自回归核心循环（`LlmPrefill::run_impl` & `LlmDecode::run_impl`）**：
   - **动态 PA 扩页 KV Cache**（`vip_llm_kv_cache.cc`）：先用 `VIP_BUFFER_CREATE_LOCK_VA` 锁住一整段虚拟地址空间（Reserve 40-bit VA），再随着上下文 `real_len` 增长按需以 **per-head 4KB 对齐 (`VIP_BUFFER_CREATE_FILL_PA`)** 逐页补充物理内存，彻底告别静态预分配大块 KV 内存导致的 OOM。
   - **Sliding Window 与 GDN 状态**：支持窗口环绕写入 `(real_len % sliding_window_size) * increase` 与混合线性注意力模型（GDN/Mamba）中 `conv_cache` / `recurrent_state` 在 `iter > 0` 时的输入输出缓存对调。
   - **RoPE + Mask + 采样后处理**：每步生成实时更新 `cos/sin`（含 3D mRoPE 网格）、因果掩码与 `real_len`；NPU 吐出 logits 后先执行 `VIP_FLUSH(INVALIDATE)`，再按 Fast FP16 Argmax 或 `Whisper Suppress -> Repetition Penalty -> Temperature -> Top-K -> Top-P -> Multinomial/Argmax` 输出下一 token。

### 3.3 入口 C：Linux 内核驱动架构（`vipcore.ko`）

1. **硬件探测（`vip_drv/src/os/linux/vendor/tps/vip_drv_device_platform.c`）**：
   - 匹配设备树 `.compatible = "tps,npu"`。
   - 解析 `memory-region` phandle 为专属物理堆 **`heap-exclusive`**，并遍历子节点探测双核 AHB 寄存器基址与中断号 IRQ。
   - 初始化每核电压调节器 `cluster0`/`cluster1`（`regulator_set_voltage`）、配置 `npu-dual-bus-ratio` 读写总线仲裁比例，并启用 200ms `pm_runtime` 自动挂起。
2. **字符设备 `/dev/vipcore` 与 28 路分发**：
   - `vip_drv_vipcore_device.c` 定义 `vipmisc_device` + `file_operations`（`drv_open` / `drv_release` / `drv_ioctl`），所有用户态请求汇聚至 `vipdrv_interface_call()` 的 28 个枚举分支（分配、锁VA、Wrap DMA-BUF、Submit/Wait Task、Cache 维护、Profile/Dump）。
3. **40-bit VA MMU 二级页表**：
   - 每个客户端进程或全局上下文维护 `vipdrv_mmu_info_t`，通过 **`MTLB -> STLB -> Page`** 两级页表将分散的物理页与保留堆映射成 NPU 可直接寻址的连续 40-bit 虚拟地址空间；在 KV Cache 场景下支持 VA 先保留、PA 后填表。
4. **并行调度与 Wait-Link（`vip_drv_task_parallel_sync.c`）**：
   - `vipdrv_task_submit` 将 `vipdrv_task_control_block_t` 插入设备优先队列并唤醒内核后台工作线程 `vipdrv_task_daemon_thread_handle`；工作线程动态查询空闲核掩码 `query_hardware_dispatch`，切换页表后触发硬件 Wait-Link 执行，直到 `drv_irq_handler` 收到中断完成标志并唤醒上层 `WAIT_TASK`。
5. **PM 电源状态机（`vip_drv_pm.h/.c`）**：
   - 由 `VIPDRV_POWER_OFF` ↔ `IDLE` ↔ `READY` ↔ `RUN` 与 `VIPDRV_POWER_SYS_SUSPEND` 构成分层状态机；`vpmdPOWER_OFF_TIMEOUT` 超时自动降频断电，`AUTO_CORRECT_CONFLICTS=1` 与递归锁确保并发提交任务与自动休眠之间绝不死锁。

---

## 四、推荐的一步步代码阅读路线（对应 3D 图 Q0 ~ Q5）

1. **Step 1（Makefile 与分层地图，Q0）**：读 `viplite-9200o.mk` -> `makefile.linux.def` -> `vip_drv/src/Kbuild` -> `AcuityLLM_Runtime/CMakeLists.txt`。
2. **Step 2（CV `.nb` 业务闭环，Q1）**：读 `include/nbg_linker/vip_lite.h` -> `nbg_fmt/nbg_fmt_v2.c` -> `nbg_linker/nbg_lk_network.c` (`vip_create_network` / `vip_prepare_network` / `network_prepare_patch_info`) -> `nbg_lk_group.c`。
3. **Step 3（大模型与多模态业务闭环，Q2）**：读 `AcuityLLM_Runtime/src/acuityllm_runtime.cc` -> `vip_llm_phase_initializer.cc` -> `vip_llm_transformer_prefill.cc` & `decode.cc` -> `vip_llm_kv_cache.cc` -> `vip_llm_embedding_cpu.cc` -> `processor/` & `tokenizer/`。
4. **Step 4（内核平台探测、MMU 与 11 种显存，Q3）**：读 `vendor/tps/vip_drv_device_platform.c` -> `vip_drv_vipcore_device.c` -> `vip_drv_interface.c` -> `memory/vip_drv_mmu.c` & `allocator/vip_drv_mem_allocator_array.h`。
5. **Step 5（并发调度与 PM 状态机，Q4）**：读 `task/vip_drv_task_parallel_sync.c` -> `vip_drv_pm.h` & `vip_drv_pm.c` -> `vip_drv_hardware.c`。
6. **Step 6（Debugfs、Hang Dump 与递归结构体索引，Q5）**：读 `os/linux/vip_drv_os_debug.c` -> `nbg_lk_debug.c` -> [viplite_3d.html](file:///home/ubuntu/intchains/test/packages/viplite-guide/viplite_3d.html) 内置无损结构体下钻塔。
