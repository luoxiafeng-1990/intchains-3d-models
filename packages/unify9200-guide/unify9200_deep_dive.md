# `unify-9200O` 全栈源码精读与人类思维导读（6 阶段全覆盖）

> **阅读基线**：基于 [`human-centric-code-reading`](file:///home/ubuntu/.gemini/config/skills/human-centric-code-reading/SKILL.md) 认知模型，立足 **TPS EA6530（玄铁 C920 RISC-V 64 + 双核 VIP9200O NPU）** 实际板级硬件与 [`/home/ubuntu/intchains/test/packages/unify-9200O`](file:///home/ubuntu/intchains/test/packages/unify-9200O) 本地源码，按「**Makefile 构建秩序 → 原厂 vs 自研归属边界 → 外部契约与结构体解剖 → `1:M:K` 基数 → Without/With 动机对比 → `T0→T4` 因果链与逆序销毁 → 主动排雷**」逐层讲透全部 6 个阶段。
>
> **配套交互模型**：打开本目录下 [`unify9200_3d.html`](file:///home/ubuntu/intchains/test/packages/unify9200-guide/unify9200_3d.html)（或导航页 [`index.html`](file:///home/ubuntu/intchains/test/packages/unify9200-guide/index.html)），可在 3D 场景中按时间轴播放、下钻 `cdev`/MMU/WAIT-LINK/NBG 内部过程并一键同步源码行号。

---

## 全局总览图：软件栈分层、硬件引擎与实板内存锚点

```
+---------------------------------------------------------------------------------------------------+
| [应用与真实业务调用方]                                                                             |
|  ├─ AI 推理测试: asymmetric_quantized-u8/nbrun/main.c (双核 pthread 并发跑 .nb)                     |
|  ├─ CV 算子调用: libmm/tacocv/src/ta_cv_*.c (#ifdef USE_PPU) / ta-opencv / taco-pipeline           |
|  └─ OVX 教程集:  ovx/vx_tutorial1..4 (Immediate / Graph / Inline VXC / 外部库 Bayer Demosaic)       |
+-----------------------------------+-----------------------------------+---------------------------+
                                    |                                   |
          +-------------------------v---------+                         |
          | ta_op/ (libvx.so · Intchains 自研) |                         |
          | 21 个 ta_*_vx() · 18 个 VXC 着色器  |                         |
          +-------------------------+---------+                         |
                                    |                                   |
          +-------------------------v-------------------+               |
          | Vivante_ML_Toolkit_OVXLIB_dev (libovxlib.so)|               |
          | 203 标准Op + 9 CustomOp + 5 后端选择器       |               |
          +-------------------------+-------------------+               |
                                    |                                   v
+-----------------------------------v-------------------+   +-------------------------------+
| driver/khronos/libOpenVX (libOpenVX.so.1.3.0)         |   | driver/khronos/libCL30        |
| 176 .o · 图融合优化 · NBG加载/导出 · 40VA重定位         |   | (libOpenCL.so.3.0.0 · 20 .c)  |
| 驱动 4 大硬件引擎: [NN] [TP] [SP] [PPU/EVIS] (+CPU)    |   | 仅用 [PPU/USC] + BLT + 64bFence|
+-----------------------------------+-------------------+   +---------------+---------------+
                                    |                                       |
          +-------------------------v---------------------------------------v---------------+
          | compiler/ (FIXED_ARCH_TYPE=riscv64-unknown-linux-gnu_Xuantie900_va40 预编译拷贝) |
          | libCLC.so (OpenCL C/VXC->gcSL) · libSPIRV_viv.so (SPIR-V->VIR) · libVSC.so (后端)|
          | libArchModelSw.so · libNNArchPerf.so (VIP9200O Tiling 与 SRAM/DDR 调度模型)       |
          +-----------------------------------------+---------------------------------------+
                                                    |
+---------------------------------------------------v-----------------------------------------------+
| hal/user + hal/os/linux/user (libGAL.so)                                                          |
| __attribute__((constructor)) -> 首次 gcoOS_GetTLS 懒打开 /dev/galcore -> gcPLS + gcsTLS           |
| gcoHAL / gcoVX / gcoCL / gcoHARDWARE / gcoBUFFER (2x128KB 32位VA命令环) / gcoQUEUE                |
+---------------------------------------------------+-----------------------------------------------+
                                                    | ioctl(fd, IOCTL_GCHAL_INTERFACE=30000, &args)
====================================================╪=============================================== (User/Kernel 边界)
                                                    v
+---------------------------------------------------------------------------------------------------+
| Kbuild + hal/kernel + hal/os/linux/kernel (galcore.ko)                                            |
| Major 199 (type=0 字符设备 /dev/galcore) · gckKERNEL_Dispatch() · 5 个分配器 · 40VA-40PA MMU        |
| EA6530 板级实配 (ea65xx.dtsi + gc_hal_kernel_platform_default.c):                                 |
|   ├─ Core 0 (npu1): reg = 0xc7000000 (1MB), IRQ = C_NPU0_IRQn                                     |
|   ├─ Core 1 (npu2): reg = 0xc7800000 (1MB), IRQ = C_NPU1_IRQn                                     |
|   └─ 连续预留物理内存: 驱动硬编码 base=0x1_8000_0000 (6GB), size=0x800_0000 (128MB) -> GPU VA 0xC000_0000|
+---------------------------------------------------------------------------------------------------+
```

### 全仓库源码归属与 `Makefile` 编译顺序总表

| 阶段 | 目录（仓库相对路径） | Makefile 入口 | 产出物 | 归属与修改情况（`git diff 5716fbe..HEAD` 核实） |
| :--- | :--- | :--- | :--- | :--- |
| **总控** | 根目录 `/` | [`unify-9200O.mk`](file:///home/ubuntu/intchains/test/packages/unify-9200O/unify-9200O.mk), [`makefile.linux`](file:///home/ubuntu/intchains/test/packages/unify-9200O/makefile.linux), [`makefile.linux.def`](file:///home/ubuntu/intchains/test/packages/unify-9200O/makefile.linux.def) | 调度全栈编译、拷贝头文件与库到 `build/sdk/` 及 `STAGING_DIR` | **Intchains 定制**：`unify-9200O.mk`、`Config.in`、`intchain_build.sh`；`makefile.linux` 新增挂载 `LIB_TACO_OP`；`makefile.linux.def` 强开 `40BITS_VA=1` / `MMU_40VA_40PA=1` / `DEBUG?=1`。 |
| **Stage 1** | `hal/os/linux/kernel/`, `hal/kernel/`, `hal/kernel/arch/` | [`Kbuild`](file:///home/ubuntu/intchains/test/packages/unify-9200O/Kbuild) | `galcore.ko`（安装至 `extra/unify-9200O/`） | **原厂 Vivante 6.4.18.30 为主**；**Intchains 仅修改 3 个内核文件**：`Kbuild`（设 `DEBUG=1`、`modules_install`）、[`gc_hal_options.h`](file:///home/ubuntu/intchains/test/packages/unify-9200O/hal/kernel/inc/gc_hal_options.h#L1422)（开 `gcdSUPPORT_DEVICE_TREE_SOURCE=1`）、[`gc_hal_kernel_platform_default.c`](file:///home/ubuntu/intchains/test/packages/unify-9200O/hal/os/linux/kernel/platform/default/gc_hal_kernel_platform_default.c)（重写 `tps,npu` DTS 解析与双核时钟）。 |
| **Stage 2** | `hal/os/linux/user/`, `hal/user/arch/`, `hal/user/` | [`hal/makefile.linux`](file:///home/ubuntu/intchains/test/packages/unify-9200O/hal/makefile.linux) | `libhalosuser.a` + `libhalarchuser.a` → `-Wl,-whole-archive` → `libGAL.so` | **原厂 Vivante 6.4.18.30**（仅 `hal/inc/gc_hal_options.h:1380` 同步开 `gcdSUPPORT_DEVICE_TREE_SOURCE=1`，其余 C 代码零改动）。 |
| **编译器** | `compiler/lib{VSC,CLC,SPIRV,GLSLC}`, `driver/.../vipArchPerfMdl_dev/` | 各子目录 `makefile.linux` | `libVSC.so`, `libCLC.so`, `libSPIRV_viv.so`, `libGLSLC.so`, `libArchModelSw.so`, `libNNArchPerf.so` | **原厂预编译二进制**：因 `FIXED_ARCH_TYPE=riscv64-unknown-linux-gnu_Xuantie900_va40`，Makefile 走 `else` 分支直接 `cp`，不从源码编译。 |
| **Stage 3** | `ta_op/`（29 个文件） | [`ta_op/makefile.linux`](file:///home/ubuntu/intchains/test/packages/unify-9200O/ta_op/makefile.linux) | `libvx.so` + `include/ta_op/*.h` | **Intchains 自研/集成**：6 个自研 VXC 核 + 提交 `4e700e5` 从 `gc_vx_interface.c`/`ovx12` 搬出的 12 个 OpenVX 算子（另含 FFmpeg ABI 对齐的 `ta_ffmpeg.h` 与克隆自 `ovxlib` 的 `vx_kernel.c`）。 |
| **Stage 4** | `asymmetric_quantized-u8/nbrun/`, `Vivante_ML_Toolkit_OVXLIB_dev/` | [`nbrun/makefile.linux`](file:///home/ubuntu/intchains/test/packages/unify-9200O/asymmetric_quantized-u8/nbrun/makefile.linux), [`OVXLIB/makefile.linux`](file:///home/ubuntu/intchains/test/packages/unify-9200O/Vivante_ML_Toolkit_OVXLIB_dev/makefile.linux) | `libjpeg.a`, `libovxlib.so`, 可执行文件 `nbrun` | **原厂工具包与用例**（`OVXLIB` v1.2.20；编译前自动根据 `vsi_feature_config_64x_40bit_va` 生成 `vsi_nn_feature_config.h`）。 |
| **Stage 5** | `driver/khronos/libOpenVX/` | [`libOpenVX/makefile.linux`](file:///home/ubuntu/intchains/test/packages/unify-9200O/driver/khronos/libOpenVX/makefile.linux) | `libarchmodelInterface.a`, `libOpenVX.so.1.3.0`, `libOpenVXU.so` | **原厂 Vivante OpenVX 1.3**（编译 `176 .o`；默认拷贝 372 个 `.vx` 文本，**跳过** 1.7GB 预编译 `libkernel` 头文件）。 |
| **Stage 6** | `driver/khronos/libCL30/`, `ovx/vx_tutorial1..4/` | [`libCL30/makefile.linux`](file:///home/ubuntu/intchains/test/packages/unify-9200O/driver/khronos/libCL30/makefile.linux), [`ovx/makefile.linux`](file:///home/ubuntu/intchains/test/packages/unify-9200O/ovx/makefile.linux) | `libOpenCL.so.3.0.0`, `vx_tutorial1..4` | **原厂 OpenCL 3.0 驱动与 OpenVX 教学工程**（`vx_tutorial4` 即 `ta_op` 的直接设计模板）。 |

---

## Stage 1：内核态驱动 `galcore.ko` 与 C920/EA6530 平台适配

### 1.1 外部能力抓手：3 张核心函数表（闭环总数核实）

1. **`file_operations driver_fops`**（[`gc_hal_kernel_driver.c:919-934`](file:///home/ubuntu/intchains/test/packages/unify-9200O/hal/os/linux/kernel/gc_hal_kernel_driver.c#L919-L934)）—— **共 5 个成员**：
   - `.owner = THIS_MODULE`（`:920`）
   - `.open = drv_open`（`:921`：分配 `gcsHAL_PRIVATE_DATA`，遍历核心调用 `gckKERNEL_AttachProcess` 绑定 PID）
   - `.release = drv_release`（`:922`：释放可能残留的 `commitMutex`，反向 detach PID 并 `kfree`）
   - `.unlocked_ioctl = drv_ioctl`（`:923`：唯一数据通道，仅处理 `IOCTL_GCHAL_INTERFACE=30000` 与 `IOCTL_GCHAL_PROFILER_INTERFACE`）
   - `.compat_ioctl = drv_ioctl`（`:928`/`:932`）
   - **边界提醒**：`/dev/galcore` **没有** `.mmap`、`.read`、`.write`、`.poll`！用户态映射显存是在 `drv_ioctl(gcvHAL_LOCK_VIDEO_MEMORY)` 内部直接调用内核 `vm_mmap(NULL, ...)` + `remap_pfn_range` / `dma_mmap_wc` 完成的。

2. **`gcsPLATFORM_OPERATIONS default_ops`**（接口共 15 槽位，[`gc_hal_kernel_platform.h:197-382`](file:///home/ubuntu/intchains/test/packages/unify-9200O/hal/os/linux/kernel/gc_hal_kernel_platform.h#L197-L382)；[`gc_hal_kernel_platform_default.c:145-158`](file:///home/ubuntu/intchains/test/packages/unify-9200O/hal/os/linux/kernel/platform/default/gc_hal_kernel_platform_default.c#L145-L158)）—— **实际生效 4 / 15**：

   | 槽位 | 绑定函数（`platform_default.c`） | 实际行为 |
   | :--- | :--- | :--- |
   | `.adjustParam` | `_AdjustParam`（`:146`, `:730-735`） | 调用 `gpu_parse_dt()` + `gpu_add_power_domains()` |
   | `.getGPUPhysical` | `_GetGPUPhysical`（`:147`, `:936-977`） | DT 模式下直通 `*GPUPhysical = CPUPhysical` |
   | `.setPower` | `_set_power`（`:155`, `:248-252`） | **Intchains 改为空桩**：直接 `return gcvSTATUS_OK;` |
   | `.setClock` | `_set_clock`（`:156`, `:220-245`） | 对 `gpd.gclk[sub_index]` 的 `core` 和 `shader` 执行 `clk_prepare/enable` 或 `disable/unprepare` |

3. **`gcsALLOCATOR_OPERATIONS`（11 槽位）与 5 个默认内存分配器**（[`gc_hal_kernel_allocator_array.h:78-95`](file:///home/ubuntu/intchains/test/packages/unify-9200O/hal/os/linux/kernel/allocator/default/gc_hal_kernel_allocator_array.h#L78-L95)）：

   | 顺序 | 分配器名称 | 函数表（实现数/11） | 核心机制与关键约束 |
   |---:|:---|:---|:---|
   | 1 | `"gfp"` | `GFPAllocatorOperations`（10/11，缺 `Attach`） | `alloc_pages_exact`/`alloc_page` + `dma_map_page/sg`，支撑 `gcvPOOL_VIRTUAL`；若启用 IOMMU 则跳过注册（`_gfp.c:1110`）。 |
   | 2 | `"user"` | `UserMemoryAllocatorOperations`（8/11） | 导入用户态指针/物理地址（`pin_user_pages` 或 `follow_pfn`）；`MapKernel`/`UnmapKernel` 返回不支持。 |
   | 3 | `"dmabuf"` | `DmabufAllocatorOperations`（8/11） | `get_dma_buf` + `dma_buf_attach` + `dma_buf_map_attachment`，零拷贝导入 `dma-heap` / V4L2 / 编解码器帧。 |
   | 4 | `"dma"` | `DmaAllocatorOperations`（10/11，缺 `Attach`） | `dma_alloc_coherent` / `dma_alloc_wc`（因 `NO_DMA_COHERENT=0` 启用），主要服务内核非分页命令队列与页表。 |
   | 5 | `"reserved-mem"` | `reserved_mem_ops`（11/11，`Alloc` 返回 OOM） | 专管连续预留物理内存区（`request_mem_region` + `ioremap_wc` + `remap_pfn_range`）。 |

### 1.2 核心结构体成员与 `1 : M : K` 基数矩阵

| 结构体（`文件:行号`） | 核心成员（与执行逻辑紧邻） | 9200O 双核实机基数 |
| :--- | :--- | :--- |
| **`gckGALDEVICE`** (`gc_hal_kernel_device.h:74-146`) | `os`, `platform`, `contiguous*[2]`, `lowContiguous*`, `devices[2]`, `devIDs[2]`, `devCount`, `args` | **1**（全局唯一总设备壳） |
| **`gckDEVICE`** (`gc_hal_kernel.h:1353-1499`) | `id`, `coreInfoArray[21]`, `coreNum`, `database` (`gckDB`), `mmus[]`, `kernels[21]`, `commitMutex`, `powerMutex`, `irqLines[21]`, `registerBasesMapped[21]` | **1**（`devCoreCounts={16,0}` -> `devCount=1`） |
| **`gckKERNEL`** (`gc_hal_kernel.h:424-584`) | `os`, `device`, `hardware`, `type`, `core`, `chipID`, `command`, `eventObj`, `mmu`, `sharedPageTable`, `processPageTable`, `atomClients`, `db`, `monitorTimer`, `sema` | **M = 2**（`kernels[0]`=`npu1`，`kernels[1]`=`npu2`） |
| **`gckCOMMAND`** (`gc_hal_kernel.h:641-795`) | `feType` (`WAIT_LINK`), `queues[2]` (`videoMem/logical/address`), `waitPos` (`logical/address/offset/size`), `mutexQueue`, `fence` | **2**（每核 1 个，各含 **2** 条 4KB 环形命令队列） |
| **`gckEVENT`** (`gc_hal_kernel.h:859-908`) | `queues[29]` (`gcsEVENT_QUEUE`), `freeQueueCount`, `pending` (原子位图), `freeEventList`, `interruptCount` | **2**（每核 29 个软件事件槽位 + bit 29/30/31 硬件异常位） |
| **`gckMMU`** (`gc_hal_kernel_mmu.h:308-388`) | `mtlbSize/Entries/Logical/Physical`, `safePage*`, `dynamicArea1M/4K`, `dynamicLowArea1M/4K`, `contiguousBaseAddresses[2]`, `flatMapping` | **1**（`sharedPageTable=1` 且 `40BIT_VA=1` 强制 `processPageTable=0`，**全核全进程共享**！） |
| **`gcsHAL_PRIVATE_DATA`** (`gc_hal_kernel_device.h:148-158`) | `device` (`gckGALDEVICE`), `pidOpen`, `isLocked`, `devIndex` | **K**（每次 `open("/dev/galcore")` 分配 1 个挂在 `filp->private_data`） |

### 1.3 板级硬件与 DTS 真实配置（`ea65xx.dtsi` vs 驱动硬编码差异！）

在 Linux 内核 [`ea65xx.dtsi:1927-1954`](file:///home/ubuntu/intchains/test/linux/arch/riscv/boot/dts/tps/ea65xx.dtsi#L1927-L1954) 与 [`tps-ea6530-em20-dk-v31.dts:86-89`](file:///home/ubuntu/intchains/test/linux/arch/riscv/boot/dts/tps/tps-ea6530-em20-dk-v31.dts#L86-L89) 中：
- 主节点 `vip_npu`：`compatible = "tps,npu"`，`clock-names = "npu"`（800 MHz）。
- 两个子核心：`npu0:cluster0@c7000000`（`reg = 0xc7000000`, 1MB, `C_NPU0_IRQn`）与 `npu1:cluster1@c7800000`（`reg = 0xc7800000`, 1MB, `C_NPU1_IRQn`）。
- 板级预留内存：`npumem: linux,npu { reg = <0x4 0x00000000 0x1 0x00000000>; }`（4GB 处）。
- **但请注意驱动里的实码行为**（[`gc_hal_kernel_platform_default.c:364-365`](file:///home/ubuntu/intchains/test/packages/unify-9200O/hal/os/linux/kernel/platform/default/gc_hal_kernel_platform_default.c#L364-L365)）：`gpu_parse_dt()` **并没有解析 DTS 的 `memory-region`**，而是直接硬编码 `contiguousBase = 0x180000000`（6GB 地址）、`contiguousSize = 0x8000000`（128MB）！在 `gcdENABLE_40BIT_VA=1` 下，因为 `128MB <= 1GB`，`_SetupContiguousVidMem`（`gc_hal_kernel_device.c:2108-2161`）把它全部放入 `lowContiguousVidMem`（`gcvPOOL_SYSTEM_32BIT_VA`），并扁平映射到 **GPU VA `0xC000_0000`**。

### 1.4 严格生命周期因果链（`T0 → T4` 创建 & 逆序销毁）

```
[T0] module_init(viv_dev_init) [gc_hal_kernel_driver.c:1498]
      ├─ gckPLATFORM_Init() [platform_default.c:1094] -> 挂上 gpu_dt_ids ("tps,npu")
      └─ platform_driver_register(&viv_dev_driver) [:1509]
      ⚠ T0 结束后【尚不存在】：platform->device、galDevice、ioremap、5个分配器、gckMMU、kthread、IRQ、/dev/galcore！

[T1] 设备树匹配回调 viv_dev_probe(pdev) [:1175]
      ├─ 设 40-bit DMA Mask -> _InitModuleParam() -> _AdjustParam() [gpu_parse_dt + gpu_add_power_domains]
      └─ _SyncModuleParam() -> drv_init() [:1300]

[T2] gckGALDEVICE_Construct() [device.c:2618]
      ├─ gckOS_Construct() -> 导入 5 个分配器 (gfp, user, dmabuf, dma, reserved-mem)
      ├─ ioremap 双核寄存器 + _SetupContiguousVidMem (注册 0x180000000 128MB 为 lowContiguousVidMem)
      └─ 对核心 0, 1 分别 gckKERNEL_Construct() [kernel.c:585]:
          ├─ 共享 gckDB -> gckHARDWARE_Construct (开时钟+软复位) -> 共享 gckMMU (建 40VA->40PA 页表 + 16M 扁平映射)
          └─ gckCOMMAND_Construct (2x4KB 队列) -> gckEVENT_Construct (29槽) -> gckCOMMAND_Start (写入首个 WAIT-LINK 死循环)

[T3] gckGALDEVICE_Start() [device.c:3544]
      ├─ kthread_run(threadRoutine, "galcore_deamon/0-0" & "0-1") (nice=-20 守护线程)
      ├─ request_irq(irqLines[i], isrRoutine, ...) -> 注册硬中断
      └─ gckHARDWARE_SetPowerState(gcvPOWER_OFF_BROADCAST) -> 空闲先降功耗

[T4] 暴露设备节点 [driver.c:1127-1131 -> :1029]
      ├─ type==0 (默认): register_chrdev(major=199, "galcore", &driver_fops) -> class_create("graphics_class") -> device_create("galcore")
      └─ 此时 /dev/galcore (199:0) 在 devtmpfs 正式长出！

[逆序销毁 T4⁻¹ → T0⁻¹] viv_dev_exit() -> platform_driver_unregister -> viv_dev_remove -> drv_exit() [:1147]:
  T4⁻¹: device_destroy() -> class_destroy() -> unregister_chrdev(199, "galcore")   [先摘掉 /dev 入口，杜绝新 open]
  T3⁻¹: gckGALDEVICE_Stop(): POWER_OFF_EXIT -> free_irq() -> killThread=1 + up(sema) + kthread_stop()
  T2⁻¹: gckGALDEVICE_Destroy(): debugfs清理 -> 逆序销毁 kernels[1..0] (Command->MMU->Hardware->DB) -> iounmap -> 释放 reserved-mem -> gckOS_Destroy
  T0⁻¹: gckPLATFORM_Terminate() -> gpu_remove_power_domains() -> platform = NULL
```

### 1.5 Stage 1 真实代码缺陷与定制陷阱清单

1. **时钟句柄泄露 Bug（[`gc_hal_kernel_platform_default.c:278,283-286` vs `:258`](file:///home/ubuntu/intchains/test/packages/unify-9200O/hal/os/linux/kernel/platform/default/gc_hal_kernel_platform_default.c#L258-L286)）**：`gpu_add_power_domains()` 用局部变量 `int num_clks` 接返回值，**从未给全局变量 `gpd.num_clks` 赋值**，导致卸载时 `gpu_remove_power_domains()` 循环 `0 < 0` 一次不执行，`clk_get` 全部泄露。
2. **数组负下标越界写坏相邻字段（[`gc_hal_kernel_platform_default.c:301-302`](file:///home/ubuntu/intchains/test/packages/unify-9200O/hal/os/linux/kernel/platform/default/gc_hal_kernel_platform_default.c#L301-L302)）**：`index = get_global_core_index(string_names[i]); gpd.local_core_index[index] = i;` 没有校验 `index < 0`。若 `clock-names` 不是 `"npu1"`/`"npu2"`（如 DTS 里的 `"npu"`！），`index == -1` 会直接向 `local_core_index[-1]` 写入，**踩坏结构体紧邻的前一个字段 `gpd.num_clks`**！
3. **`gpu_parse_dt` 32位读取陷阱（[`:356-357`](file:///home/ubuntu/intchains/test/packages/unify-9200O/hal/os/linux/kernel/platform/default/gc_hal_kernel_platform_default.c#L356-L357)）**：用 `be32_to_cpu(reg_prop[0])` 读 32 位地址，而 `ea65xx.dtsi` 声明了 `#address-cells = <2>`（如 `reg = <0x0 0xc7000000 0x0 0x100000>`），会导致 `reg_base` 读成 `0x0`、`reg_size` 读成 `0xc7000000`！实际运行依赖的真实 DTS 或修复补丁需特别核对此处。
4. **40VA 与 `processPageTable` 冲突**：模块参数 `processPageTable` 默认为 `1`，但 `gc_hal_kernel.c:708-709` 在 `#if gcdENABLE_40BIT_VA` 下硬将其覆写为 `0`（全进程共用一张 40-bit MMU 页表）。

---

## Stage 2：用户态抽象底座 `libGAL.so`

### 2.1 编译链接结构与符号隔离

- [`hal/makefile.linux`](file:///home/ubuntu/intchains/test/packages/unify-9200O/hal/makefile.linux) 先并行构建 [`hal/user/arch/`](file:///home/ubuntu/intchains/test/packages/unify-9200O/hal/user/arch/makefile.linux) → `libhalarchuser.a` 与 [`hal/os/linux/user/`](file:///home/ubuntu/intchains/test/packages/unify-9200O/hal/os/linux/user/makefile.linux) → `libhalosuser.a`，再由 [`hal/user/makefile.linux`](file:///home/ubuntu/intchains/test/packages/unify-9200O/hal/user/makefile.linux#L89-L95) 用 `-Wl,-whole-archive -lhalarchuser -lhalosuser -Wl,-no-whole-archive` 整包焊进 `libGAL.so`。
- [`hal/user/libGAL.map`](file:///home/ubuntu/intchains/test/packages/unify-9200O/hal/user/libGAL.map) 只导出 `gcoOS_*`、`gcoHAL_*`、`gcoVX_*`、`gcoCL_*`、`gcoBUFFER_*`、`gcsSURF_NODE_*`、`gcfMEM_*` 等顶层前缀，用 `local: *;` **把所有底层 `gcoHARDWARE_*` / `gcoHARDWAREVX_*` 符号藏在 `.so` 内部**。

### 2.2 核心结构体与 `1 : M : K` 基数

| 层级 | 结构体（`文件:行号`） | 核心字段 | 实例数量 |
| :--- | :--- | :--- | :--- |
| 进程全局 | **`gcsPLS gcPLS`** (`hal/inc/gc_hal_priv.h:221`, `gc_hal_user_os.c:168`) | `os`, `hal`, `bDeviceOpen`, `reference` (原子计数), `vxContextGlobalLock`, `destructor[gcvAPI_COUNT]` | **1** / 进程 |
| OS 句柄 | **`struct _gcoOS`** (`gc_hal_user_os.c:126-160`) | `device` (主 fd), `devices[2]` (`/dev/galcore*` fd 数组), `deviceCount`, `heap` | **1** / 进程 |
| HAL 总控 | **`struct _gcoHAL`** (`gc_hal_user.h:5547-5583`) | `chipCount`, `hwTypes[]`, `chipIDs[]`, `coreIndexs[]`, `devices` (`gcoDEVICE[]`), `deviceCount` | **1** / 进程 |
| 线程 TLS | **`gcsTLS`** (`gc_hal_base.h:290-334`) | `currentType`, `currentCoreIndex`, `currentDevIndex`, `currentHardware`, `defaultHardware`, `engineVX`, `handle` (`dlopen` 自身防卸载) | **M**（每线程 1 个，经 `pthread_key_t gcProcessKey`） |
| 硬件上下文 | **`struct _gcoHARDWARE`** (`gc_hal_user_hardware.h:1097-1436`) | `contexts` (内核 `gckCONTEXT` 句柄), `deltas`, `engine[gcvENGINE_GPU_ENGINE_COUNT]` (`buffer`+`queue`+`stallSignal`), `features[]`, `broCoreMask` | 每线程按需懒建；`engineVX->hardwares[]` 每个设备 1 个 |
| 命令环 | **`struct _gcoBUFFER`** (`gc_hal_user_buffer.c:200-319`) | `commandBufferList/Tail` (2×128KB 环形 `gcoCMDBUF`), `subCommitHead/Tail`, `patchLists[]`, `autoCommit` | **1** / `gcoHARDWARE` 引擎（强制 **32-bit VA**，即使 40VA 芯片也加 `gcvALLOC_FLAG_32BIT_VA`！） |

### 2.3 `T0 → T1 → T2` 真实懒加载启动链（纠正“构造即 open”的常见误区！）

```
[T0: dlopen / main() 之前]
  __attribute__((constructor)) _ModuleConstructor() [gc_hal_user_os.c:534, 977-1101]
   └─ 仅创建 gcProcessKey、_ConstructOs()(malloc gcoOS + 堆)、初始化 gcPLS 互斥锁
   ⚠ 此时【尚未 open("/dev/galcore")】！bDeviceOpen = FALSE, gcPLS.hal = NULL！

[T1: 首次调用任意 OS/HAL 接口（如 vxCreateContext -> gcoOS_GetTLS()）]
  _GetTLS() -> _OpenDevice(gcPLS.os) [gc_hal_user_os.c:1115-1288]
   ├─ open("/dev/galcore", O_RDWR)（失败重试5次后直接 exit(1)！）
   ├─ gcoHAL_ConstructEx(..., &gcPLS.hal) [gc_hal_user.c:1327]:
   │    ├─ ioctl(gcvHAL_VERSION) 校验用户/内核版本一致
   │    └─ ioctl(gcvHAL_CHIP_INFO) 获取双核数量、类型、chipID
   └─ _QueryVideoMemory() -> ioctl(gcvHAL_QUERY_VIDEO_MEMORY) 记录内存池大小
   ⚠ 此时仍未创建 gcoHARDWARE、gckCONTEXT 和 128KB 命令缓冲！

[T2: 首次硬件操作（gcmGETHARDWARE / gcoVX_Construct / gcoCL_CreateProcessor）]
  gcoHARDWARE_ConstructEx() [gc_hal_user_hardware.c:6983-8055]
   ├─ ioctl(gcvHAL_QUERY_CHIP_IDENTITY) + gcQueryFeatureDB()
   ├─ _Attach() -> ioctl(gcvHAL_ATTACH) 在内核建 gckCONTEXT
   └─ gcoBUFFER_Construct() -> ioctl(ALLOCATE_LINEAR_VIDEO_MEMORY + LOCK_VIDEO_MEMORY) 分配 2x128KB 命令环
```

### 2.4 显存零拷贝、40-bit VA 锁定与 `gcoVX` 多核切换

- **注意废弃 API 陷阱**：[`gc_hal_user_os.c:3076`](file:///home/ubuntu/intchains/test/packages/unify-9200O/hal/os/linux/user/gc_hal_user_os.c#L3076) 的 `gcoOS_AllocateVideoMemory` 和 `:3344` 的 `gcoOS_LockVideoMemory` 已标记 `OBSOLETE`（后者会把 40-bit VA 强转截断为 32-bit `gctUINT32`！）。正确入口在 [`gc_hal_user.c`](file:///home/ubuntu/intchains/test/packages/unify-9200O/hal/user/gc_hal_user.c)：
  - 分配：`gcoHAL_AllocateVideoMemory`（`:3594`）→ `gcvHAL_ALLOCATE_LINEAR_VIDEO_MEMORY`；
  - 零拷贝包装（物理地址 / DMA-BUF / 用户指针）：`gcoHAL_WrapUserMemory`（`:3940`）→ `gcvHAL_WRAP_USER_MEMORY`；
  - 锁定取 40-bit GPU VA：`gcoHAL_LockVideoMemoryEx`（`:3636`）→ `gcvHAL_LOCK_VIDEO_MEMORY`，返回 64-bit `gctADDRESS`（拆为 `VXADDRESS_LOW`/`HIGH` 填入 192B NN/TP 描述符）。
- **双核切换原理**：[`gcoVX_SwitchContext()`](file:///home/ubuntu/intchains/test/packages/unify-9200O/hal/user/gc_hal_user_vx.c#L2833-L2885) 把当前线程 `tls->currentHardware`、`tls->currentCoreIndex`、`tls->currentType` 切换到 `tls->engineVX->hardwares[DeviceID]`，后续 `gcoOS_DeviceControl()` 自动从 TLS 盖章发给内核对应核；若是 Combined 多核模式，则直接在命令流插 `CHIP_ENABLE (0x0D << 27 | 1<<chipID)` 包并行驱动双核。

---

## Stage 3：Intchains 自研 CV 加速库 `ta_op/` (`libvx.so`)

### 3.1 文件盘点与归属拆分（共 29 个文件）

- **2 个 Makefile**：[`ta_op/makefile.linux`](file:///home/ubuntu/intchains/test/packages/unify-9200O/ta_op/makefile.linux)（SDK 正式编译）vs [`ta_op/Makefile`](file:///home/ubuntu/intchains/test/packages/unify-9200O/ta_op/Makefile)（独立调试用，多链 `-lvdtproxy -lEmulator` 但把 `$(LDFLAGS)` 错放 `$^` 前）。
- **5 个 `.h` + 4 个核心 `.c`**：[`ta_ffmpeg.h`](file:///home/ubuntu/intchains/test/packages/unify-9200O/ta_op/ta_ffmpeg.h)（克隆 FFmpeg 4.x `AVFrame` 布局定义 `ta_avframe_t`，提交 `fcc6ca6` 注释掉了 `phys_addr` 以实现与 `AVFrame` 1:1 强转互转）、[`vx_common.h`](file:///home/ubuntu/intchains/test/packages/unify-9200O/ta_op/vx_common.h)/[`vx_common.c`](file:///home/ubuntu/intchains/test/packages/unify-9200O/ta_op/vx_common.c)（暴露 **21** 个 `ta_*_vx` API）、[`vx_kernel.c`](file:///home/ubuntu/intchains/test/packages/unify-9200O/ta_op/vx_kernel.c)（克隆自 `ovxlib` 的 `vsi_nn_vxkernel.c`）、[`vx_node_create.c`](file:///home/ubuntu/intchains/test/packages/unify-9200O/ta_op/vx_node_create.c)（19 个节点工厂）、[`vxc_resource.c`](file:///home/ubuntu/intchains/test/packages/unify-9200O/ta_op/vxc_resource.c)（内嵌 **18 份** VXC 着色器字符串 `evis_resource[18]`）。
- **18 个 `*_kernel.c` 文件**（注意实际是 **18** 个，不是 17 个）：
  - **6 个 Intchains 原创算子**（初始提交 `c031e73`，枚举 `100,101,103..106`）：`drawline`、`drawrectangle`、`raw2rgb`、`yuv2rgb`、`add_weighted`、`laplacian`。
  - **12 个 OpenVX 1.2 改写算子**（提交 `4e700e5`，从原厂 `gc_vx_interface.c` + `ovx12_vxcKernels` 抽出，枚举 `107..117`）：`erode`、`dilate`、`channelCombine`、`channelExtract`、`sobel`、`phase`、`magnitude`、`gaussian`、`absdiff`、`bitwise`、`warp_affine`、`warp_perspective`。

### 3.2 动机对比：Without `ta_op` vs With `ta_op` & 提交 `4e700e5` 为什么搬出内置算子？

| 维度 | Without `ta_op`（仅 VPU PP / RISC-V CPU） | With `ta_op` (`libvx.so`) |
| :--- | :--- | :--- |
| **算力通路** | `libmm/tacocv` 里 VPU PP 只支持简单裁剪缩放和 `YUV420P/NV12` CSC（[`ta_cv_yuv2rgb.c:29`](file:///home/ubuntu/intchains/test/packages/libmm/tacocv/src/ta_cv_yuv2rgb.c#L29)）；Sobel/Warp/Canny/Morph/Draw 等全掉回 CPU。 | 统一接管 `ta_avframe_t`，通过 `ENABLE_PPU` 分支直接调度 **VIP9200O PPU EVIS 向量指令**（每线程 4~16 像素 `VXC_DP4x4`）。 |
| **为何 `4e700e5` 把内置算子改写为 User Kernel？** | 原厂 `gc_vx_interface.c` 里的内置 OpenVX 算子（如 `vxSobel3x3Node`/`vxWarpAffineNode`）**没有实现 `vxoBinaryGraph_SaveShaderOperation` 钩子**，调用 `vxGenerateNBG()` 无法导出 `.nb` 离线图！ | User VXC Kernel 走 `vxoProgramKernel_FunctionVX()`（`gc_vx_kernel.c:9698`），支持 `gcfVX_CaptureState()` 录制并导出 NBG（尽管目前 `vx_common.h:23` 将 `TA_NO_SAVE_NBG_RUN_VIP` 设回 `1` 默认不导出）。 |

### 3.3 `ta_op` 源码实查高危 Bug 与性能陷阱（已逐行核验）

| 级别 | 位置 | 实查问题（1:1 源码证据） |
| :--- | :--- | :--- |
| **致命 (死代码)** | `vx_common.c` 全部 20 个函数 | 均写 `#ifdef VX_MEMORY_TYPE_HOST_PHYSICAL`，但 `VX_MEMORY_TYPE_HOST_PHYSICAL` 是 **`enum` 枚举值**（`sdk/inc/VX/vx_types.h:1385`）而非 `#define` 宏！预处理恒为 FALSE，**零拷贝物理地址路径从未生效**（全退化为 `VX_MEMORY_TYPE_HOST`，甚至 `ta_draw_line_vx:177` 里写了未定义变量 `memory_flag` 都能编译通过就是铁证！）。 |
| **致命 (栈溢出)** | `vx_common.c:840, 858-877` | `ta_erode_vx` 声明 `vx_node node[3];`，但在 `RGB24/BGR24` 分支写到 **`node[6]`**，发生 4 个指针的栈缓冲区越界！ |
| **致命 (空指针/越界)** | `vx_common.c:2080-2092` | `ta_add_weighted_vx` 把 `GRAY8` 放进 `RGB24` 分支乘以 3 倍步长越界；平面分支里 `input_2_vx[0]` **从未创建（保持 `NULL`）**就直接传给 `create_add_weighted_node`。 |
| **高危 (通道错乱)** | `vx_common.c:476-513` | `ta_yuv2rgb_vx` 处理 `YUV420P` 时把 `input.data[1]` 绑了两次、漏掉 V 平面 `data[2]`；结尾 RGBP 通道互换修改的是按值传入的局部变量 `output`，且发生在建 Tensor 之后（完全无效）。 |
| **高危 (Kernel 失效)** | `vxc_resource.c:90,343,1392,1543` | `drawline_uv` 缺分号导致 VXC 编译失败；`drawrectangle_uv` 残留向 `(100,100)` 写调试像素；`dilate_vx` 核函数名叫 `dilate_3x3_U8toU8` 与 `dilate_kernel.c` 的 `vx_dilate` 不匹配；`sobel_vx` 出现非法标识符 `3x3_xy`。 |
| **性能与内存泄漏** | `vx_common.c`（11 个 API）+ `vx_node_create.c:87` | 每次调用都冷启动 `vsi_nn_CreateContext()`（重开 `/dev/galcore` + JIT 编译 `.vx` 源码！）并在 11 个函数末尾直接调 `vxReleaseGraph/Context` **泄漏 `vsi_nn_*` 包装结构体**；`create_drawrectangle_solid_node` 每次泄漏 `malloc` 的 `kernel_info`；`ta_cv_draw_rectangle.c:44` 画一个框调用 4×3=12 次 `ta_fill_rectangle_vx`，触发 **12 次完整上下文创建与 VXC JIT 编译**！ |

---

## Stage 4：神经网络应用 `nbrun` 与 `OVXLIB` (`libovxlib.so` v1.2.20)

### 4.1 架构与表驱动契约

1. **特性头动态生成**：[`OVXLIB/src/makefile.linux:23-32`](file:///home/ubuntu/intchains/test/packages/unify-9200O/Vivante_ML_Toolkit_OVXLIB_dev/src/makefile.linux#L23-L32) 在编译前自动把 `vsi_feature_config_64x_40bit_va` 经 `gcc_gen_feature_config_header.sh` 生成 `include/vsi_nn_feature_config.h`（开启 `VSI_40BIT_VA_SUPPORT` 与 `VX_VA40_EXT_SUPPORT=1`）。
2. **文件体量**：`src/ops/` **193 `.c`**（对应 `ops.def` 203 个标准算子 + 19 个内部算子）；`src/custom/` **9** 个自定义算子；`src/kernel/` 下按 5 大后端分目录：**`cpu/` (98) · `evis/` (88) · `cl/` (80) · `vx/` (27) · `sp/` (10)**；`src/libnnext/vsi_nn_libnnext_resource.c` 内嵌 313 个 `.vx` 与 156 个 `.cl` 着色器源码（89,485 行）。
3. **两张核心分发表**：
   - 算子表 **`vsi_nn_op_proc_t`**（`include/vsi_nn_ops.h:119-129`）：6 个钩子 `init`、`compute`、`deinit`、`check`、`setup`、`optimize` + `input_num`/`output_num`。
   - 内核后端表 **`vsi_nn_kernel_backend_t`**（`include/kernel/vsi_nn_kernel.h:216-221`）：在 `main()` 前通过 `__attribute__((constructor))`（`vsi_nn_daemon.h:55`）注册进全局 HashMap，含 `setup[5]`（`CPU=0, EVIS=1, CL=2, VX=3, SP=4`）和自定义 `select`。
4. **量化类型联合体 `vsi_nn_dtype_t`**（`include/vsi_nn_tensor.h:98-144`）：统一承载 4 种量化参数——**DFP**（`fl`）、**Affine**（`scale` + `zero_point`）、**Per-Channel**（`scales[]`/`zero_points[]`/`channel_dim`）、**Per-Group/GPTQ**（`group_scales`/`group_size`）。

### 4.2 Without-NBG (`resnet_v1_50_asymu8`) vs With-NBG (`nbrun`) 实测对比

| 对比维度 | Without-NBG (`resnet_v1_50_asymu8/`) | With-NBG (`nbrun/`) |
| :--- | :--- | :--- |
| **网络描述代码** | `vnn_mynn.c`：**4,652 行**（ACUITY 硬编码拓扑与 100 次权重偏移加载） | `vnn_case.c`：**396 行**（通用加载任意 `.nb` 模型） |
| **图规模** | `NET_NODE_NUM = 123`，`NET_TOTAL_TENSOR_NUM = 225` | `NET_NODE_NUM = 1`（单个 `VSI_NN_OP_NBG` 节点）+ 仅 I/O 张量 |
| **Verify 编译耗时** | **实测 `resnet_v1_50_asymu8/log.txt`：Create 79ms，Verify 达 14,580ms（14.58 秒）**（需在线融合 55 个 NN 组并调用 ArchModel Tiling） | **瞬时完成**：仅解析 `.nb` 头、分配内存并完成 40-bit VA 补丁重定位 |
| **双核运行** | 单线程单卡 | 按 `deviceCount` 启动多线程并发推理（每线程独立 Context+Graph） |

### 4.3 `nbrun` 多核执行流与“文档 vs 代码”实查纠正

- **核心生命周期**：`vsi_nn_CreateContext()` → `vsi_nn_CreateGraph()` → `vsi_nn_AddNode(VSI_NN_OP_NBG)` → `vsi_nn_SetupGraph()`（`OptimizeGraph` → 拓扑排序 → `setup_node` → 逆/正两遍 `optimize_node` → `compute_node` 调 `vsi_nn_op_nbg.c:122` `vxImportKernelFromURL` + `vxCreateGenericNode`）→ `vsi_nn_VerifyGraph()` → 多线程 `vsi_nn_RunGraph()`（含 1 次不计时 warm-up）→ 逆序释放。
- **排雷纠正（`nbrun/readme.txt` 与 `main.c` 代码不一致）**：`readme.txt` 写着设置 `export VIV_VX_GRAPH_DEVICE_ID=2` 跑双核双图，但 [`nbrun/main.c:302-308`](file:///home/ubuntu/intchains/test/packages/unify-9200O/asymmetric_quantized-u8/nbrun/main.c#L302-L308) 写死了只要设 `VIV_VX_GRAPH_DEVICE_ID` 就强制 `deviceCount = 1`！想真正起 **2 个线程分别绑 Core 0 (`npu1`) 和 Core 1 (`npu2`) 并发跑两张图**，必须在命令行末尾传核数参数 `./nbrun model.nb input.tensor 2` 且不要设该环境变量（`main.c:284-295`）。
- **后端选择优先级真相**（`src/kernel/vsi_nn_kernel.c:1230-1289`）：默认优先级不是直觉上的 `VX > EVIS`，而是 **`SP(5) > EVIS(4) > CL(3) > VX(2) > CPU(1)`**（`conv2d`/`softmax` 等因只实现了 `setup[VX]` 才直接命中 `VX`）；而 `matrixmul`、`layer_norm`、`gelu` 等 **34 个算子**额外注册了 `REGISTER_VX_FIRST_KERNEL_SELECTOR`，将优先级改排为 `SP(4) > VX(3) > EVIS(2) > CL(1) > CPU(0)`。

---

## Stage 5：OpenVX 1.3 运行时与 NPU 图编译器 `libOpenVX.so`

### 5.1 内部模块构成与 1.7 GB `libkernel` 的真实面貌

- [`driver/src/makefile.linux`](file:///home/ubuntu/intchains/test/packages/unify-9200O/driver/khronos/libOpenVX/driver/src/makefile.linux) 实际编译链接 **176 `.o`**：**41** Core + **3** Ops + **28** SP (`sp/*.c`) + **61** NN Layers (`layers/*.c`) + **9** API + **33** 视觉核 (`kernels/gc_vxk_*.c`) + **1** unity-include 图优化器（`gc_vx_graph_optimization.c` 直接 `#include "details/compiler/ovx_main.c"` 吞入约 40 个优化 Pass），外加静态库 `libarchmodelInterface.a`、预编译 `libArchModelSw.so`、`libNNArchPerf.so`、`libVSC.so`、`libGAL.so`。
- **`libkernel/`（1.7 GB）为何没有拖慢编译？**：4 个目录（`libnnvxc`、`libnngpu`、`libovx12`、`libovxgpu`）内含 `380 .h + 4 .c` 共 **1.67 GB** 的预编译二进制字节数组（针对 `VIP9200O_PID0X10000049_VA40`），仅当开启 `USE_VXC_BINARY=1` 或 `USE_VXC_EMBEDDED=1` 时才编译。当前配置两者均为 `0`，只把 **6.7 MB（372 个）纯文本 `.vx`** 拷到 `build/sdk/` 供运行时按需 JIT。

### 5.2 VIP9200O 四大硬件引擎协同矩阵

| 引擎（NBG 目标枚举） | 负责算子 | 指令生成与调度路径（`driver/khronos/libOpenVX/driver/src/`） |
| :--- | :--- | :--- |
| **NN Engine** (`TARGET_NN=2`) | Conv2D/3D, DWConv, Deconv, GEMM, MaxPool | `archModelInterface.c` 调 `libArchModelSw/libNNArchPerf` 算 Tiling 与 VIP-SRAM 复用 → `gc_vx_nn_encoder.c` 压缩权重 → `gc_vx_nn_command.c` 生成 192B VA40 描述符 → `gcoVX_ProgrammCrossEngine(gcvVX_ACCELERATOR_NN)` |
| **TP Engine** (`TARGET_TP=3`) | Transpose, Reshuffle, Softmax, Eltwise, Pad, Upsample | `gc_vx_nn_command.c` (`GetTPGeneralCommandInfo:11828`) 生成 192B VA40 TP 描述符 → `gcoVX_ProgrammCrossEngine(gcvVX_ACCELERATOR_TP)` |
| **SP Engine** (`TARGET_SP=6`) | 紧跟在 NN 后的融合后处理 & LayerNorm/RMSNorm/Softmax/RNN | `ovx_main.c` 融合 Pass 触发 → `sp/*.c`（28 个微码生成器）生成 `vx_spinst_s` → `vxnneCommandBuffer_ExecuteCommands` 先调 `gcoVX_ProgrammStreamProcessor` 灌入 SP 指令 SRAM，再踢起 NN 引擎 |
| **PPU / EVIS / SH** (`TARGET_SH=1`) | 自定义 `.vx` / OpenCL C 算子（及硬核不支持的形状回退） | `gc_vx_program.c` (`dlopen("libCLC.so")` 编成 `gcSHADER`) → `gc_vx_kernel.c:5460` (`libVSC.so:vscCreateKernel` 带 `USE_40BIT_MEM_ADDR` 编出 PPU 机器码) → `gcoVX_InvokeKernelShader` |
| **CPU Fallback** (`TARGET_SW=4`) | RPN / NMS / User CPU 节点 | 执行前**强制** `gcfVX_Flush(gcvTRUE)` 停等 NPU 全部落盘，再跑主机 C 函数 |

### 5.3 双热路径全链路（在线编译 `vxVerifyGraph` vs 离线加载 `vxImportKernelFromURL`）

```
[热路径 A：在线编译与 NBG 导出]
vxVerifyGraph() [gc_vx_graph.c:34434] -> vxoGraph_VerifyGraph() [:34058]
  1. 校验参数/写依赖 -> 建拓扑 -> 分配非虚拟张量内存
  2. vxoGraphOpt() [details/compiler/ovx_main.c:568]: ~40+ Pass 融合 (Conv+Relu, Conv+SP, FC<->Conv 等)
  3. InitializeAllNodeKernels(): 各层 REGISTER_LAYERS() 选定 NN/TP/SP/SH 目标
  4. GenerateGroups -> GenerateMPSplit() [gc_vx_multi_core.c:396]: 多核 X/Y/Z 轴切分与 Halo 重叠计算
  5. VerifyParallel() -> libArchModelSw Tiling & VIP-SRAM/DDR 规划
  6. vxnneExecutionLayer_GenerateCommands() -> 写 192B NN/TP 命令 -> GenerateCommandBuffer() 预录制整图命令流
  7. (可选) vxGenerateNBG() [gc_vx_binary.c:35990]: 两遍式导出 'VPMN' NBG v2 (.nb + 40bit patch 表)

[热路径 B：离线 NBG 加载与 40-bit VA 重定位]
vxImportKernelFromURL() [gc_vx_kernel.c:10943] -> vxoBinaryGraph_LoadNBG() 解析段与 I/O Meta -> 挂到 kernel->base.reserved
  └─ vxVerifyGraph() -> vxoBinaryGraph_GenerateStatesBuffer() [gc_vx_binary.c:11718]
       ├─ 校验双核数/AXI-SRAM/VIP-SRAM 容量
       ├─ nbglk_create_memory(): 申请 DDR 池 + 32-bit VA 命令缓冲 (nnCmdBuff/tpCmdBuff/shCmdBuff) + 权重上传
       └─ binaryGenerateStatesBuffer() -> vxoBinaryGraph_Patch40bitVa() [gc_vx_binary.c:16074]:
            把 NBG 里的相对偏移按本次实际分配的 40-bit 基址拆成低 32 位与高 8 位写入指令流，
            并把输入/输出张量地址偏移记入 inputPatch[]/outputPatch[] 实现运行时 O(1) 换帧指针！
  └─ vxProcessGraph() [gc_vx_graph.c:35711]
       └─ gcoVX_SwitchContext(graph->deviceID) -> vxoBinaryGraph_Run() -> SubmitWLFECommand()
            -> gcoVX_ReplayEx(initStatesBuff -> statesBuff) -> gcoVX_Flush() -> gcoHAL_CommitDone() -> RestoreContext()
```

---

## Stage 6：OpenCL 3.0 驱动 (`libCL30/`) 与 `ovx/` 教学工程

### 6.1 OpenCL 3.0 外部契约与 20 个 `.c` 文件全景

- **ICD 双模封装**（[`libCL30/makefile.linux`](file:///home/ubuntu/intchains/test/packages/unify-9200O/driver/khronos/libCL30/makefile.linux) + [`gc_cl_api.c`](file:///home/ubuntu/intchains/test/packages/unify-9200O/driver/khronos/libCL30/gc_cl_api.c)）：
  - 默认 `BUILD_OPENCL_ICD=0`：导出完整 `libOpenCL.so.3.0.0`（带 `libOpenCL.so.3/.1/.so` 软链）；若为 `1` 则只导出 3 个 ICD 入口。
  - 所有对象首字段都是 `clsObject.dispatch` 指针，指向全局 `clgDispatchTableEntry`（默认 `clgApiFunctionTable`；设环境变量 `VIV_TRACE=1` 切到 `gc_cl_log.c` 打全参数日志，`VIV_TRACE=2` 切到 `gc_cl_tracer.c`）。
- **20 个源文件分工**：`gc_cl.c`（constructor 初始化平台）、`gc_cl_api.c`（表路由）、`gc_cl_platform.c`（单例平台）、`gc_cl_device.c`（`gcoCL_GetOCLDeviceCount` + `gcoCL_CreateProcessor` 枚举 VIP 设备，初始化 2048 槽/数组的 64-bit HW Fence 池与 ring `cmdPool`）、`gc_cl_context.c`、`gc_cl_mem.c`（Buffer/Image + DMA-BUF/ExtSRAM）、`gc_cl_sampler.c`、`gc_cl_program.c`（`dlopen("libCLC.so")` 编译 `.cl` 或 `libSPIRV_viv.so` 解码 SPIR-V）、`gc_cl_kernel.c`（调 `libVSC.so:vscCreateKernel` 生成 PPU 机器码并在 NDRange 参数变化时特化重编译缓存）、`gc_cl_command.c`、`gc_cl_enqueue.c`、`gc_cl_chip.c`（**绕过 `gcoHARDWARE` 状态机**，直接拼装 FE 包与 ThreadWalker 寄存器 `0x0250..0x0258` + kick `0x0248=0xBADABEEB`）、`gc_cl_command_buffer.c`（`cl_khr_command_buffer`）、`gc_cl_event.c`、`gc_cl_extension.c`（Compiler Proxy）、`gc_cl_gl.c`、`gc_cl_profiler.c`、`gc_cl_log.c`、`gc_cl_tracer.c`、`gc_cl_resource.c`。

### 6.2 `ovx/vx_tutorial1..4` 阶梯设计与 `ta_op` 的血缘关系

- `vx_tutorial1`：Immediate 模式单算子（`vxuSobel3x3`）。
- `vx_tutorial2`：Graph 模式 5 算子串联（`Gaussian3x3 -> Sobel3x3 -> Magnitude -> ConvertDepth -> Threshold` + `vxVerifyGraph` + `vxProcessGraph`）。
- `vx_tutorial3`：内联 VXC C 字符串自定义算子（`vxCreateProgramWithSource` + `vxBuildProgram("-cl-viv-vx-extension")` + `VXC_ReadImage/AbsDiff/WriteImage`）。
- **`vx_tutorial4`（`ta_op/` 的直接母版！）**：把 5×5 Bayer Demosaic 编译成独立动态库 `libtutorial4_kernel.so`，通过 `vxPublishKernels()` 注册 `vx_kernel_description_t`、把预生成 512-bit `VXC_DP4x8/2x8` 权重表绑定为 `_viv_uniform`——这正是 `ta_op/vx_kernel.c` 与 18 个 `*_kernel.c` 的 1:1 复刻模板！

---

## 可能混淆的边界与细节（提前厘清 / 主动排雷）

1. **命名与文件位置盲区：“`ta_op` 到底算 OpenVX 还是 OVXLIB？为何 OpenCL 也出现在 AI 驱动包里？”**
   - `ta_op`（`libvx.so`）**不是底层驱动**，而是建在 `libovxlib.so` + `libOpenVX.so` 之上的业务算子封装库；而 `libCL30` 在 VIP9200O 上**只能调度 PPU/USC 可编程着色器核与 BLT 拷贝**，**完全碰不到 NN 硬核和 TP/SP 引擎**——跑 AI 卷积网络必须走 `libOpenVX` / `libovxlib`。
2. **字符设备归属与 `devtmpfs` 边界**：
   - `/dev/galcore`（`199:0`）由 `galcore.ko` 通过传统 `register_chrdev(199, "galcore", &driver_fops)` + `device_create()` 注册（**占用 199 号段的 0..255 全范围**，双核共享这一个 `/dev/galcore` 节点，靠 `gcsHAL_INTERFACE.coreIndex` 区分 `npu1`/`npu2`）；
   - **`viplite-9200o` 也用 Major `199`**（`/dev/vipcore`，`199:0`）！因此同一内核绝对不能同时 `insmod galcore.ko` 和 `vipcore.ko`！
3. **`libGAL.so` 的“双段延迟启动”与 `exit(1)` 炸弹**：
   - `_ModuleConstructor`（`main()` 前）**不会** `open("/dev/galcore")`，直到第一次调 HAL/OS API 触发 `gcoOS_GetTLS()` 时才打开；且如果 `/dev/galcore` 不存在或权限不足，重试 5 秒后它会直接在库函数里调用 **`exit(1)`** 杀掉进程，而不是返回错误码！
4. **`libCL30` 的两大反直觉陷阱（源码实查纠正）**：
   - **40-bit VA 在 OpenCL 里默认被关掉了！**：即使 9200O 支持 40-bit VA，`gc_cl_device.c:1645-1651` 写死了 `if (1) { device->useVA32 = gcvTRUE; }`，除非设置 `export OCL_DEBUG_VA64=1`（而 `libOpenVX` / `galcore` 默认直接开 40-bit VA）。
   - **`gcvOPTION_OCL_IN_THREAD = TRUE` 的极性反转**：`inThread=TRUE` 意味着**直接在调用者线程同步编包提交**（不建 worker 线程），只有设 `=0` 或用乱序队列/跨队列事件等待时才会另起 `clfCommandQueueWorker` 线程！
   - **OpenCL 等待完成不走内核信号量**：`clFinish`/`clWaitForEvents` 是在用户态轮询 64-bit 显存 HW Fence（GPU 命令流自己写 `0x0E1A/0x0E26/0x0E1B` 寄存器落盘），而 OpenVX 常规路径则通过 `gcvHAL_USER_SIGNAL` 走硬件中断唤醒内核阻塞等待队列。
5. **预留内存 6GB 物理地址 `0x180000000` vs 32-bit 命令缓冲区的共存机制**：
   - 为什么硬件 MMU 打开了 40-bit VA，命令缓冲区（`gcoBUFFER` / `nnCmdBuff` / `tpCmdBuff`）却依然强制带 `gcvALLOC_FLAG_32BIT_VA`？因为 VIP9200O 的 **FE（Front-End 取指前端）只支持 32-bit 虚拟地址**，所以 `galcore.ko` 在 `4GB` 以下低地址区（`0xC000_0000`）划出扁平映射与 `dynamicLowArea` 专门放指令流与页表，而把大块权重与特征图放进 40-bit VA 空间。
