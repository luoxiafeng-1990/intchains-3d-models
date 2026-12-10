# TPS EA6530 真实硬件全链路内存深度研读指南（上电 BootROM → SAPOS/U-Boot/OpenSBI → Linux 6.6 Sv48 运行时 → NPU/Carveout）

> **源码基准**：本机 `workshop-debian` 仓库 `/home/ubuntu/intchains/test`（`boot/sapos`、`boot/u-boot`、`boot/opensbi`、`linux/` 6.6.0-tps `tag: tps-firmware-1.8`、`packages/`）  
> **真实硬件实测基准**：飞书「板子」表 `tblbDCLJWAoQUGtT`（31 块 EA6530 板卡，含实机只读采集 [192.168.59.207 `MES20-16A`](file:///home/ubuntu/intchains/test/linux-mm-guide/LINUX_MEMORY_SYSTEM_DEEP_DIVE.md) 与 `192.168.58.135`，以及 [em20_retest_20261119](file:///home/ubuntu/intchains/test/workspace/em20_retest_20261119/RETEST_REPORT.md) 多板实测）  
> **QEMU 对照基准**：`/home/ubuntu/qemu-sim`（[tps_ea65xx.c](file:///home/ubuntu/qemu-sim/qemu-8.2.2/hw/riscv/tps_ea65xx.c)、[run_qemu.sh](file:///home/ubuntu/qemu-sim/run_qemu.sh)、[tps-ea65xx-evb-fast.dts](file:///home/ubuntu/qemu-sim/images/tps-ea65xx-evb-fast.dts)、[smoke_test.log](file:///home/ubuntu/qemu-sim/images/smoke_test.log)）  
> **Code Graph 底座（已扩展包含上电引导 + NPU/Carveout 驱动）**：[linux-mm-src/](file:///home/ubuntu/intchains/test/linux-mm-guide/linux-mm-src)（149 个精选源码/设备树文件）→ **CodeGraph**（[codegraph.db](file:///home/ubuntu/intchains/test/linux-mm-guide/linux-mm-src/.codegraph/codegraph.db)：**102** 个 C/C++ 文件、**7,456** 节点、**18,672** 条边）与 **Graphify**（[graph.html](file:///home/ubuntu/intchains/test/linux-mm-guide/linux-mm-src/graphify-out/graph.html) / [GRAPH_REPORT.md](file:///home/ubuntu/intchains/test/linux-mm-guide/linux-mm-src/graphify-out/GRAPH_REPORT.md)：**120** 个代码文件、**6,642** 节点、**18,799** 条边、**179** 个社区）

---

## 零、真实 EA6530 硬件规格、飞书板池与本地 QEMU 差异澄清

此前同步雷神主机的基线分析是基于 `/home/ubuntu/qemu-sim`（`tps-ea65xx` `2 GiB` 单段连续模型）得出的。回到**真实 TPS EA6530 芯片与板卡**，从硬件微架构、分页模式、物理 Bank 分布到上电启动链都有本质区别：

### 0.1 真实 EA6530 芯片与典型在线实测数据
1. **处理器核架构**：8 核 **玄铁 C920**（64-bit，支持 **Sv48** 4 级页表、`Zicbom`、玄铁自定义 `[63:59]` 扩展页表内存属性 `ALT_SVPBMT`）+ 1 核 **E906 SAP 协处理器**（32-bit，专司上电 Pre-boot 与低功耗休眠/唤醒，独占 `128 KiB` 片上 SRAM `[0x0000_0c00_0000, 0x0000_0c02_0000)`，共享 `512 KiB` DBGRAM `[0x0000_1420_0000, 0x0000_1428_0000)`）。
2. **双通道 LPDDR4X 控制器**：`mpu0@c3000000` + `mpu1@c3100000`（见 [ea65xx.dtsi:450-501](file:///home/ubuntu/intchains/test/boot/u-boot/arch/riscv/dts/ea65xx.dtsi#L450-L501)），支持 **非交织（No-Interleave，默认）** 与 **双通道交织（Interleave，`0xc2f0_87f4` 写 `1` 或 `0`）** 两种物理地址映射。
3. **飞书「板子」表（`tblbDCLJWAoQUGtT`，全表 31 块 EA6530 板卡）代表机型与实测内存**：
   | 代表板型 | 飞书板池代表 IP / 记录状态 | DTS / DTBO 配置 | 物理内存总量 | Linux `MemTotal` / 可用实况 | 保留区扣减账本 |
   | :--- | :--- | :--- | :--- | :--- | :--- |
   | **MES20-16A / EM20-DK-16A (非交织默认)** | `192.168.59.207` (空闲实测)、`192.168.58.135` (空闲实测)、`192.168.56.140` (`DK03`) | [tps-ea6530-mes20-16a1-v30.dts](file:///home/ubuntu/intchains/test/linux/arch/riscv/boot/dts/tps/tps-ea6530-mes20-16a1-v30.dts) + [reserved_mem_no_interleave_6g.dts](file:///home/ubuntu/intchains/test/linux/arch/riscv/boot/dts/tps/overlays/reserved_mem_no_interleave_6g.dts) + [config.txt](file:///home/ubuntu/intchains/test/products/taco_dk/ea65xx/config.txt) | `16 GiB - 2 MiB` (`16,382 MiB`)，3 个不连续 Bank | **`10,094,540 KiB` (`9,857.95 MiB` ≈ `9.6 GiB`)** | `tacosysmem` `[4 GiB - 4 KiB]` (`@0x0005_0000_1000`) + `npumem` `[2 GiB]` (`@0x0001_8000_0000`) + `vmemmap` `[256 MiB]` + Kernel/早期保留 `[~156 MiB]`（`CMA 128 MiB` 计入 `MemTotal`） |
   | **EM20-DK / MES20 (16G 交织态)** | `ddr_interleave=true` + `8g.dtbo` | 启用 [ddr_interleave_16g.dts](file:///home/ubuntu/intchains/test/linux/arch/riscv/boot/dts/tps/overlays/ddr_interleave_16g.dts) + [reserved_mem_interleave_8g.dts](file:///home/ubuntu/intchains/test/linux/arch/riscv/boot/dts/tps/overlays/reserved_mem_interleave_8g.dts) | `16 GiB - 2 MiB`，高区合并为连续 `15 GiB` | ~`7.6 GiB`（留 `8G` 媒体+NPU） | `tacosysmem` `[4 GiB - 4 KiB]` (`@0x0002_0000_1000`) + `npumem` `[4 GiB]` (`@0x0004_0000_0000`) + `vmemmap` `[256 MiB]` |
   | **MES20-8A / MES15-8A (8G 非交织)** | `192.168.59.88`、`192.168.59.123`、`192.168.59.78` ([MES7 复测](file:///home/ubuntu/intchains/test/workspace/em20_retest_20261119/raw/MES7_59.78__cpu_clk_dhrystone_stream_coremark_fan.txt)) | [tps-ea6530-mes20-8a1-v30.dts](file:///home/ubuntu/intchains/test/linux/arch/riscv/boot/dts/tps/tps-ea6530-mes20-8a1-v30.dts) / `mes15-8a-w-v20.dts` + `no_interleave_6g.dtbo` | `8 GiB - 2 MiB` (`8,190 MiB`)，3 Bank (`1022M + 3G + 4G`) | **`~1.8 GiB` (`1,806.2 MiB`)**（与 `MES7_59.78` `free -h` 实测一致） | `tacosysmem` `[4 GiB - 4 KiB]` (`@0x0005_0000_1000`) + `npumem` `[2 GiB]` (`@0x0001_8000_0000`) + `vmemmap` `[128 MiB]` |
   | **MES15-4A (4G)** | 无独立保留或需按 `config.txt` 裁剪 | [tps-ea6530-mes15-4a-v20.dts](file:///home/ubuntu/intchains/test/linux/arch/riscv/boot/dts/tps/tps-ea6530-mes15-4a-v20.dts) | `4 GiB - 2 MiB` (`4,094 MiB`)，3 Bank (`1022M + 1G + 2G`) | ~`1.9 GiB`（若仅启用 `npumem 2G`） | `vmemmap` `[64 MiB]`；注意 `mes15-4a-w-v20.dts:40` 存在 `0x400000000` 多写一个 `0` 的 16 进制笔误 |
   | **本地 QEMU (`-M tps-ea65xx -m 2G`)** | `/home/ubuntu/qemu-sim` | [tps-ea65xx-evb-fast.dts:228-260](file:///home/ubuntu/qemu-sim/images/tps-ea65xx-evb-fast.dts#L228-L260) | `2 GiB` (`2,048 MiB`)，单段连续 `< 4 GiB` | `1,720,120 KiB` (`1,679.8 MiB`) | 仅 `mmode_resv0/1` `[512 KiB]` (`nomap`) + `CMA` `[128 MiB]`，无 NPU / 无 Carveout |

### 0.2 真实硬件（16G `MES20-16A`）vs 本地 QEMU（2G）五大本质差异
| 维度 | 本地 QEMU 模拟态（[tps_ea65xx.c](file:///home/ubuntu/qemu-sim/qemu-8.2.2/hw/riscv/tps_ea65xx.c#L1043) + [smoke_test.log](file:///home/ubuntu/qemu-sim/images/smoke_test.log#L103-L111)） | 真实 EA6530 硬件态（`192.168.59.207` `MES20-16A` `journalctl -k` + `/proc/iomem` 实证） | 代码级因果解释 |
| :--- | :--- | :--- | :--- |
| **1. 分页级数** | **`Sv39`** (`3` 级页表，`PAGE_OFFSET = 0xffff_ffd8_0000_0000`，`vmalloc = 64 GiB`) | **`Sv48`** (`4` 级页表，`PAGE_OFFSET = 0xffff_af80_0000_0000`，`vmalloc = 32 TiB`，`vmemmap = 2048 GiB`) | 虽两者 DT 都写 `mmu-type = "riscv,sv39"`，但 `set_satp_mode()` ([init.c:785-835](file:///home/ubuntu/intchains/test/linux/arch/riscv/mm/init.c#L785-L835)) **实测硬件 `CSR_SATP`**：真实 C920 接受 `SATP_MODE_48`，而 QEMU 模型使用 `TYPE_RISCV_CPU_THEAD_C906` 仅接受 `SATP_MODE_39` |
| **2. 物理地址空间与 Zone** | 单段 `0x4000_0000 ~ 0xbfff_ffff`，全部位于 `4 GiB` 以下；`ZONE_DMA32` 独大，`ZONE_NORMAL` **为空** | **3 段物理 Bank**（`1022 MiB + 7 GiB + 8 GiB`），中间隔着 **`3 GiB` 外设 MMIO 洞**与 **`8 GiB` 双通道地址空洞**；`ZONE_DMA32`（`240,716` 页）+ **`ZONE_NORMAL`（`2,282,931` 页）**并存 | 双 LPDDR4X 非交织模式下，Bank 1 挂于 `0x0001_4000_0000`，Bank 2 挂于 `0x0005_0000_0000`；`SPARSEMEM_EXTREME` 为此跳过中间空洞，不浪费任何 `struct page` |
| **3. OpenSBI 2 MiB 保留窗** | DT `memory` 从 `0x4000_0000` 开始，由 OpenSBI 注入 `mmode_resv0/1` (`no-map` `512 KiB`) 将连续内存硬切为 `memory.cnt = 2` | 板级 DTS 直接令 Bank 0 从 **`0x0000_0000_4020_0000`** 起步！前 `[0x4000_0000, 0x4020_0000)` (`2 MiB`) 被刻意踢出 `/memory`，同时仍携带 `mmode_resv0/1` | 该 `2 MiB` 窗口专为 U-Boot 加载 `fw_jump.bin` (`0x4000_0000`)、扁平 DTB (`0x4010_0000`) 与 DTBO 暂存区 (`0x401a_0000`) 留白，且避免进入线性映射 |
| **4. 引导接力链路** | QEMU 跳过存储加载，由机器模型预加载并直接切换 PC (`TPS_HANDOFF`) | 真机完整跑通：`BootROM -> DBGRAM Boot.fr (E906 Preboot + C920 SPL) -> U-Boot M-Mode (@0x7000_0000) -> E906 sapboot.fr (@0x0c00_0000 SRAM) -> OpenSBI fw_jump (@0x4000_0000) -> Linux (@0x4020_0000)` | 真实 DDR 芯片规格识别 (`MR5/MR8`)、双控制器 Training、交织寄存器配置 (`0xc2f0_87f4`) 与 `config.txt` DTB 改写全部发生在 U-Boot SPL / U-Boot 阶段 |
| **5. Carveout 与 NPU 池** | 无 `tacosysmem`，无 `linux,npu` | `carveout-heap` (`4 GiB - 4 KiB`) + `linux,npu` (`2 GiB` 或 `4 GiB`)，且**故意不写 `no-map`**（`map non-reusable`） | 因无 `no-map`，内核为这 `6 GiB` 保留区照常建 `vmemmap struct page`（使 `pfn_to_page`/`follow_pfn`/`dma_proxy` 可查），再由 `memblock_reserve()` 永久踢出 Buddy |

---

## 一、上电复位全链路：从无 DRAM 的 SRAM 荒原到 Linux 入口的接力

```
[T0: 上电复位 BootROM @ 0x0800_0000]  ──▶ 无外部 DRAM，仅依赖片上 SRAM 与 DBGRAM
        │  加载 Boot.fr 到 DBGRAM [0x1420_0000 ~ 0x1427_ffff] (512 KiB)
        ▼
[T1: E906 Pre-boot @ 0x1420_0200]       ──▶ boot-pre.bin (7.5 KiB): 切换 CPU L2 BRAM 为 L2 Cache，唤醒 C920 Core 0 跳至 0x1420_2000
        │
[T2: C920 U-Boot SPL @ 0x1420_2000]     ──▶ 配置 SYSMAP 缓存属性 → 初始化 mpu0/mpu1 LPDDR4X → 写 0xc2f0_87f4 交织开关 → 放开 NoC 访问
        │  此时 DRAM 首次上线！加载 u-boot.itb 到 DRAM 0x7000_0000
        ▼
[T3: U-Boot M-Mode @ 0x7000_0000]       ──▶ 设 ram_top 上限 ≤ 4 GiB → 读 config.txt → dtenvapply 改写内存参数 → 打 DTBO Overlay
        │  搬运四件套：fw_jump.bin->0x4000_0000 | sapboot.fr->0x0c00_0000 SRAM | kernel.itb->0x4300_0000 (->0x4020_0000) | rootfs->0x4500_0000
        ▼
[T4: OpenSBI fw_jump @ 0x4000_0000]     ──▶ PMP 锁死前 512 KiB (RX+RW) → FDT 注入 mmode_resv0/1 (no-map) → mret 降权 S-Mode
        │
[T5: Linux _start @ 0x4020_0000]        ──▶ a0=hartid, a1=0x4010_0000(DTB), satp=Bare(MMU OFF)
```

### 1.1 Stage T0–T1：Boot.fr 物理拼装、DBGRAM 布局与 E906 唤醒 C920
1. **`Boot.fr` 的精确二进制拼装**（见 [boot/u-boot/Makefile:1845-1854](file:///home/ubuntu/intchains/test/boot/u-boot/Makefile#L1845-L1854)）：
   - `Boot.fr` 并非单一程序，而是由 `512 B` ISI 镜像头 + 精确填充到 `7,680 B`（`0x1e00 B`）的 `boot-pre.bin` + 紧随其后的 `u-boot-spl.bin` 拼接而成，打包指令指定 `-j sap -a 0x14200000 -e 0x14200200`。
   - 上电后片上 BootROM 将 `Boot.fr` 搬入 **`DBGRAM`**（基址 `0x0000_0000_1420_0000`，见 [base-map.h:48](file:///home/ubuntu/intchains/test/boot/sapos/include/asm/arch-e906/base-map.h#L48)），先启动 32 位 E906 SAP 核：
     - `0x1420_0000 ~ 0x1420_01ff` `[512 B]`：ISI 头。
     - `0x1420_0200 ~ 0x1420_1eff` `[7,424 B]`：`boot-pre.bin` 代码与数据区（[preboot.ld.S:9](file:///home/ubuntu/intchains/test/boot/sapos/arch/riscv/e906/preboot.ld.S#L9) 定义 `MEM_TXT: ORIGIN = 0x14200200, LENGTH = 0x1d00`）。
     - `0x1420_1f00 ~ 0x1420_1fff` `[256 B]`：`SRAM_RTLDATA` 打印缓冲。
     - `0x1420_2000 ~ ...`：`u-boot-spl.bin`（`CONFIG_SPL_TEXT_BASE=0x14202000`，见 [uboot_defconfig:10](file:///home/ubuntu/intchains/test/products/common/configs/uboot_defconfig#L10)）。
2. **E906 `rom-main.c` 执行芯片L2/DDR门控初始化**（[rom-main.c:10-24](file:///home/ubuntu/intchains/test/boot/sapos/arch/riscv/e906/rom-main.c#L10-L24)）：
   - 先向 `ITCS_C_SYSM_MPU0_BASE + 0x28`（`0xc30f_0028`）和 `MPU1 + 0x28`（`0xc31f_0028`）写 `0x3`，在 DRAM 训练完成前物理封锁总线的 DDR 访问；
   - 调用 `itcs_sysm_switch_bram(CPU, L2CACHE_MODE)`（[sysm.c:204-224](file:///home/ubuntu/intchains/test/boot/sapos/drivers/sysm/sysm.c#L204-L224)），将两个 C920 Cluster 的共享 L2 RAM 从复位态切回标准 **L2 Cache**；
   - 调用 `itcs_core_enable(CPU, 0, 0x14202000, 0)`，将大核 **C920 Core 0** 的复位向量指向 `0x1420_2000` 并释放复位。

### 1.2 Stage T2：U-Boot SPL 开缓存、双 LPDDR4X 控制器训练与地址模式切换
C920 在 M-Mode 下运行位于 DBGRAM 的 SPL：
1. **开 Cache 前先写硬件 `SYSMAP` 属性**：SPL 在 [board_common.c:216-239](file:///home/ubuntu/intchains/test/boot/u-boot/board/tps/common/board_common.c#L216-L239) 中执行 `cpu_init_before_cache()`，调用 `setup_features()` 配置玄铁 C920 CSR（`CSR_MCCR2`, `CSR_MXSTATUS`, `CSR_MHINT` 等），并用 `sysm_set_memory_attr()` 设置裸机物理属性区，确保 `[0x4000_0000, 0xc000_0000)` 和 `0x1_0000_0000+` 可缓存，而 `[0xc000_0000, 0x1_0000_0000)` 外设 MMIO 为强序非缓存。
2. **双路 LPDDR4X 探测与硬件交织开关**：`spl_board_init()`（[board_common.c:671-709](file:///home/ubuntu/intchains/test/boot/u-boot/board/tps/common/board_common.c#L671-L709)）对 `EA65XX` 宏 `MPU_MAX_NUM = 2` 循环调用 `uclass_get_device(UCLASS_RAM, i)` → 进入 **`cdns_ddr_probe()`**（[lpddr4_4x.c:3899-3927](file:///home/ubuntu/intchains/test/boot/u-boot/drivers/ram/tps/lpddr4_4x.c#L3899-L3927)）：
   - `get_device()`（[lpddr4_4x.c:2409-2483](file:///home/ubuntu/intchains/test/boot/u-boot/drivers/ram/tps/lpddr4_4x.c#L2409-L2483)）实时读取 LPDDR4X **MR8/MR5** 寄存器，自动识别颗粒容量（`density`, `io_width`, `rank_nums`）并写入环境变量 `ddr_chip_size`（如 `"8GB"`、`"16GB"`）；
   - **`0xc2f0_87f4` 硬件地址重映射核心**（[lpddr4_4x.c:3915-3925](file:///home/ubuntu/intchains/test/boot/u-boot/drivers/ram/tps/lpddr4_4x.c#L3915-L3925)）：若环境变量 `ddr_interleave=true` 且非 `16GB` 双单颗粒特殊态，则向 `ITCS_DRAM_ADDRMODE` (`0xc2f0_87f4`) 写入 `1` 开启双通道物理交织；否则写 `0`（非交织，产生 3 段 Bank）；
   - 随后 `adjust_ddr_port_priority()` 调整 8 个 AXI 端口优先级，最后 `eable_ddr_access()`（`:656-669`）向 `0xc30f_0028` / `0xc31f_0028` 写 `0x0` 正式打通内存总线！
3. **加载正式 U-Boot**：SPL 按 XOM（`board_boot_order()`）从 MMC0/MMC1/SPI/ETH 读取 `u-boot.itb`，根据 [uboot.its:19](file:///home/ubuntu/intchains/test/boot/u-boot/uboot.its#L19) 加载至 DRAM **`0x0000_0000_7000_0000`** 移交控制权。

### 1.3 Stage T3：U-Boot M-Mode 内存重排、`config.txt` 动态改写与四件套加载
1. **重定位上限限制在 4 GiB 内**：`dram_init()` 读取 FDT DRAM 后，[dram.c:36-51](file:///home/ubuntu/intchains/test/boot/u-boot/arch/riscv/cpu/c9xx/dram.c#L36-L51) 中的 `board_get_usable_ram_top()` 强制将 U-Boot 自身重定位栈顶压在 `SZ_4G`（实际在 Bank 0 上界 `0x8000_0000` 即 `2 GiB` 附近），保障 32 位外设 DMA 在 U-Boot 期间正常工作。
2. **动态修改内核设备树内存拓扑**：
   - `choose_ddr_interleave_dtbo()`（[board_common.c:554-574](file:///home/ubuntu/intchains/test/boot/u-boot/board/tps/common/board_common.c#L554-L574)）：若 `config.txt` 开启了 `ddr_interleave=true`，按 `bi_dram` 总容量自动向 `dtoverlay` 追加 `ddr_interleave_4g.dtbo`、`ddr_interleave_8g.dtbo` 或 `ddr_interleave_16g.dtbo`；
   - **`dtenvapply` (`apply_memory_overrides()`，[cmd_dtenv.c:71-153](file:///home/ubuntu/intchains/test/boot/u-boot/board/tps/common/cmd_dtenv.c#L71-L153))**：解析 `config.txt` 中的 `total_mem`（`MEM_BASE_ADDR = 0x1_4000_0000` 起按 `(total_mem - 1024) * 1 GiB` 计算高区容量）、`tacosys_mem_addr/size`、`npu_mem_addr/size`，校验不越界不重叠后覆写 DTB；
   - 再顺序执行 [config.txt](file:///home/ubuntu/intchains/test/products/taco_dk/ea65xx/config.txt) 中声明的 overlay（实机默认加载 **`reserved_mem_no_interleave_6g.dtbo`** 与 **`dmabufheap_force_uncache.dtbo`**）。
3. **四件套加载物理坐标**（见 [tps-common.h:22-78](file:///home/ubuntu/intchains/test/boot/u-boot/include/configs/tps-common.h#L22-L78) 与 [kernel.its:11-28](file:///home/ubuntu/intchains/test/linux/arch/riscv/boot/kernel.its#L11-L28)）：
   | 载荷 | 加载物理地址 | 说明 |
   | :--- | :--- | :--- |
   | **`kernel.itb` (压缩暂存)** | `0x0000_0000_4300_0000` (`kernel_addr_r`) | `bootm` 将其内部 LZ4 Linux `Image` **原地解压到 `0x0000_0000_4020_0000`** |
   | **Linux 扁平 DTB (含 Overlay)** | `0x0000_0000_4010_0000` (`fdt_addr_r`) | 与 `fdt_overlay_addr_r = 0x401a_0000` 一起置于前 `2 MiB` 安全窗口，`fdt_high=0xffffffffffffffff` 禁止重定位 |
   | **OpenSBI `fw_jump.bin`** | `0x0000_0000_4000_0000` (`opensbi_addr`) | 编译期固定 `FW_TEXT_START=0x40000000`、`FW_JUMP_ADDR=0x40200000` |
   | **`sapboot.fr` (E906 运行时)** | `0x0000_0000_0c00_0000` (`sap_addr`) | 拷入 **128 KiB E906 SRAM**（[soc.ld.S:8-17](file:///home/ubuntu/intchains/test/boot/sapos/arch/riscv/e906/soc.ld.S#L8-L17)），随后 `bootsap 0xc000000`（[cmd_bootsap.c:18-56](file:///home/ubuntu/intchains/test/boot/u-boot/board/tps/common/cmd_bootsap.c#L18-L56)）拉起 E906 进入休眠/低功耗守护循环（[soc-main.c:405-434](file:///home/ubuntu/intchains/test/boot/sapos/arch/riscv/e906/soc-main.c#L405-L434)） |
   | **`rootfs.cpio.uboot`** | `0x0000_0000_4500_0000` (`ramdisk_addr_r`) | `initrd_high=0xffffffffffffffff` 禁止重定位 |
4. **注意 TPS 独特启动顺序**：与标准“SPL → OpenSBI → S-Mode U-Boot”不同，EA6530 上 **U-Boot 本身运行于 M-Mode**！在 [bootm.c:89-106](file:///home/ubuntu/intchains/test/boot/u-boot/arch/riscv/lib/bootm.c#L89-L106) `boot_jump_linux()` 中，U-Boot 从环境变量取出 `opensbi_addr`（`0x4000_0000`），以 M-Mode 直接跳入 OpenSBI `fw_jump.bin` 并把 `images->ft_addr`（DTB 物理地址）写入寄存器 `a1`！

### 1.4 Stage T4：OpenSBI 硬件域隔离与 `mmode_resv` 注入
OpenSBI（[sbi_domain.c:778-803](file:///home/ubuntu/intchains/test/boot/opensbi/lib/sbi/sbi_domain.c#L778-L803) + [fdt_fixup.c:283-386](file:///home/ubuntu/intchains/test/boot/opensbi/lib/utils/fdt/fdt_fixup.c#L283-L386)）：
1. 用 RISC-V **PMP** 为自身固件创建两个 M-Mode 独占保护区并写入 `root.regions`：
   - `mmode_resv0@40000000`：`0x0000_0000_4000_0000 ~ 0x0000_0000_4003_ffff` `[256 KiB]`（M-Mode `R,X`，S/U 不可访）
   - `mmode_resv1@40040000`：`0x0000_0000_4004_0000 ~ 0x0000_0000_4007_ffff` `[256 KiB]`（M-Mode `R,W`，S/U 不可访）
2. 调用 `fdt_reserved_memory_fixup()` 遍历无 S/U 权限的区域，自动向 `/reserved-memory` 追加上述两个携带 **`no-map`** 属性的子节点；
3. 在 [platform.c:171-180](file:///home/ubuntu/intchains/test/boot/opensbi/platform/generic/platform.c#L171-L180) 与 [tps_hsm.c:594-671](file:///home/ubuntu/intchains/test/boot/opensbi/platform/generic/tps/tps_hsm.c#L594-L671) 注册多核启动/休眠唤醒（将热启动入口 `__tps_pre_start_warm` 写入 RTC NVMEM 供 E906 `soc-main.c` 唤醒使用），随后设 `mepc = 0x4020_0000` 执行 `mret` 以 **S-Mode（MMU 关闭，`satp = 0`）** 跳入 Linux `_start`。

---

## 二、Linux 启动期（Stage 0–1）：Sv48 探测、`SPARSEMEM_EXTREME` 与 16 GiB 真实物理栈

### 2.1 Stage 0：汇编自举与 `Sv48` 4 级页表确立
1. `head.S` 在 MMU 关闭态下用物理 PC (`0x4020_0000+`) 运行，主核清 `.bss` 后持 `a0 = dtb_pa` 进入 **`setup_vm()`**（[arch/riscv/mm/init.c:1048](file:///home/ubuntu/intchains/test/linux/arch/riscv/mm/init.c#L1048)）。
2. **`set_satp_mode()`（[init.c:785-840](file:///home/ubuntu/intchains/test/linux/arch/riscv/mm/init.c#L785-L840)）真实探测路径**：
   - 虽然板级 DT `cpu@0` 节点写了 `mmu-type = "riscv,sv39"`，但内核在探测阶段根本不看 DT 节点，而是构造 `early_pg_dir` 1:1 恒等映射并试写 `CSR_SATP`：
   - 先试 **Sv57**（失败）→ 调用 `disable_pgtable_l5()`（[init.c:751-756](file:///home/ubuntu/intchains/test/linux/arch/riscv/mm/init.c#L751-L756)）降级为 **Sv48 (`SATP_MODE_48`)** → **玄铁 C920 硬件回读匹配成功**！
   - 若换到本地 QEMU（实例化 C906 模型），Sv48 试写亦失败，才会调用 `disable_pgtable_l4()` 回落到 **Sv39**。
3. 由此确定**真实 EA6530（Sv48）内核虚拟布局**（`192.168.59.207` `journalctl -k` 实机输出 + [page.h:39](file:///home/ubuntu/intchains/test/linux/arch/riscv/include/asm/page.h#L39) + [pgtable.h:40-96](file:///home/ubuntu/intchains/test/linux/arch/riscv/include/asm/pgtable.h#L40-L96)）：
   | 虚拟区间 | Sv48 实机地址范围（`192.168.59.207` `MES20-16A` 实测） | 虚拟容量跨度 | 对比 QEMU Sv39 |
   | :--- | :--- | :--- | :--- |
   | `kernel` | `0xffff_ffff_8000_0000 ~ 0xffff_ffff_ffff_ffff` | `2047 MiB` | 相同 |
   | `modules` | `0xffff_ffff_0120_4000 ~ 0xffff_ffff_8000_0000` | `2029 MiB` | `~2031 MiB` |
   | **`lowmem` (线性映射)** | `0xffff_af80_0000_0000 ~ 0xffff_af86_bfe0_0000` | **`26 GiB` 跨度** (`0x6_bfe0_0000`) | `0xffff_ffd8_0000_0000` (`2 GiB`) |
   | **`vmalloc / ioremap`** | `0xffff_8f80_0000_0000 ~ 0xffff_af80_0000_0000` | **`32 TiB`** | `64 GiB` (`0xffff_ffc8_...`) |
   | **`vmemmap`** | `0xffff_8d80_0000_0000 ~ 0xffff_8f80_0000_0000` | **`2048 GiB`** | `4 GiB` (`0xffff_ffc7_...`) |
   | `pci io` / `fixmap` | `0xffff_8d7f_ff00_0000` (`16M`) / `0xffff_8d7f_fea0_0000` (`6144K`) | `16 MiB` / `6 MiB` | `0xffff_ffc6_fea0_0000+` |
   - > **关键理解**：实机 DRAM 物理容量虽是 `16 GiB - 2 MiB`，但因为非交织物理地址从 `0x0_4020_0000` 跨越 `3G + 8G` 两个空洞延伸至 `0x7_0000_0000`（`28 GiB`），故虚拟线性映射 `lowmem` 窗口跨度为 `0x6_bfe0_0000`（日志显示 `(26 GB)`），其中空洞区间**不填任何 PTE**。

### 2.2 Stage 1：真实 16 GiB `MES20-16A` (`192.168.59.207`) 全景物理内存栈（高地址 ↓ 低地址）
实机默认启用 `reserved_mem_no_interleave_6g.dtbo` + `dmabufheap_force_uncache.dtbo`，经 `/proc/device-tree`、`/proc/iomem`、`journalctl -k`、`/proc/zoneinfo` 逐字节核验后的真实物理分布如下：

| 物理地址区间（高地址 ↑ 至低地址 ↓） | 精确容量 | 所属 Zone / `memblock` 状态 | 硬件归属与代码实证 |
| :--- | :--- | :--- | :--- |
| **`0x0006_0000_0000 ~ 0x0006_ffff_ffff`** | `[4.00 GiB]` | `🔵 ZONE_NORMAL` (`FREE -> Buddy`) | **Bank 2 高半段**（CPU/系统可用主内存，`free_area[0..10]`） |
| **`0x0005_0000_1000 ~ 0x0005_ffff_ffff`** | `[4.00 GiB - 4 KiB]` | `🟡 ZONE_NORMAL` (`map non-reusable`) | **`tacosysmem` (`carveout-heap`)**：被 `6g.dtbo` 迁入 Bank 2，满足硬件编码器高 32 位相同(`0x5`)且低 32 位非 `0x0000` 的约束；**不带 `no-map`**，保留在线性映射与 `vmemmap` 中，由 `memblock_reserve()` 踢出 Buddy |
| `0x0005_0000_0000 ~ 0x0005_0000_0fff` | `[4.0 KiB]` | `🔵 ZONE_NORMAL` (`FREE / 开销页`) | Bank 2 起始第 1 个 4K 页（被刻意留空以避开 `tacosysmem` 低 32 位 `== 0` 触发硬件异常） |
| **`0x0003_0000_0000 ~ 0x0004_ffff_ffff`** | **`[8.00 GiB]`** | **`⬛ DUAL-CH ADDRESS HOLE`** | **非交织双通道地址空洞**（MPU0 止于 `0x3_0000_0000`，MPU1 始于 `0x5_0000_0000`）；靠 `SPARSEMEM_EXTREME` 跳过，`vmemmap` 开销 **0 B** |
| **`0x0002_0000_0000 ~ 0x0002_ffff_ffff`** | `[4.00 GiB]` | `🔵 ZONE_NORMAL` (`FREE -> Buddy` / 顶端含 `vmemmap` `256M` 等) | **Bank 1 高 4 GiB**（因 `6g.dtbo` 把 `tacosysmem` 移走，此段全数释放给 Linux 系统使用！内核自顶向下在此段划走 `256 MiB` `vmemmap` 与 `sparse_init` 元数据） |
| **`0x0001_8000_0000 ~ 0x0001_ffff_ffff`** | `[2.00 GiB]` | `🟡 ZONE_NORMAL` (`map non-reusable`) | **`npumem` (`linux,npu`)**：被 `6g.dtbo` 设为 `2 GiB`；由 `vipcore.ko` (`vendor_adjust_param`) 独占接管，保留 `struct page` 供用户态导入反查 |
| **`0x0001_4000_0000 ~ 0x0001_7fff_ffff`** | `[1.00 GiB]` | `🔵 ZONE_NORMAL` (`FREE -> Buddy`) | **Bank 1 起始 1 GiB**（系统可用主内存） |
| **`0x0000_8000_0000 ~ 0x0001_3fff_ffff`** | **`[3.00 GiB]`** | **`⬛ MMIO / SYS ADDRESS HOLE`** | **外设 MMIO 与系统留白空洞**：含全部片上外设寄存器（`0xc200_0000..0xd2ff_ffff`，含 `MPU0/1`, `VENC`, `VDEC`, `VIP NPU`, `GMAC`, `UART` 等）及片上 SRAM/BROM |
| `0x0000_7fe0_0000 ~ 0x0000_7fff_ffff` | `[2.00 MiB]` | `🔵 ZONE_DMA32` (`FREE`) | `ramoops@7FE00000` 默认 `status = "disabled"`，故回归 Buddy |
| **`0x0000_77e0_0000 ~ 0x0000_7fdf_ffff`** | `[128.00 MiB]` | `🟢 ZONE_DMA32` (`MIGRATE_CMA`) | **`cmamem` (`linux,cma`)**：从 `alloc-ranges 0x7000_0000..0x7fdf_ffff` 顶向下保留，平时可被 Buddy 借用，计入 `MemTotal` |
| `0x0000_4500_0000 ~ 0x0000_4690_bfff` | `[25.04 MiB]` | `🟡 ZONE_DMA32` (`BOOT-ONLY -> FREE`) | **Initrd (`rootfs.cpio.uboot`)**：解压释放 `Freeing initrd memory: 25644K` 后归还 Buddy |
| `0x0000_4020_1000 ~ 0x0000_4140_376f` | `[~18.01 MiB]` | `🟡 ZONE_DMA32` (`PG_reserved`) | **Linux 内核镜像**（代码/RO/Data/BSS 见 `/proc/iomem` 实测；`408K` `__init` 启动后释放） |
| **`0x0000_4000_0000 ~ 0x0000_401f_ffff`** | `[2.00 MiB]` | `🔴 NO-MEMBLOCK` / `NOMAP` (`512 pages unavailable`) | **OpenSBI 2 MiB 隔离窗**：DTS 从 `0x4020_0000` 开始刻意跳过此段；含 `mmode_resv0` (`0x4000_0000`, 256K RX)、`mmode_resv1` (`0x4004_0000`, 256K RW) 与 DTB (`0x4010_0000`) |
| `0x0000_1420_0000 ~ 0x0000_1427_ffff` | `[512.0 KiB]` | `⬛ 片上 DBGRAM` | 上电阶段驻留 `Boot.fr` (`boot-pre.bin @ 0x1420_0200` + `u-boot-spl.bin @ 0x1420_2000`) |
| `0x0000_0c00_0000 ~ 0x0000_0c01_ffff` | `[128.0 KiB]` | `⬛ 片上 E906 SRAM` | 运行时常驻 E906 核休眠/唤醒固件 `sapboot.fr` |

### 2.3 为什么真实硬件绝不能离开 `CONFIG_SPARSEMEM_EXTREME` 与 `vmemmap`？
1. **稀疏 Section 与空洞节流（[sparsemem.h:8-13](file:///home/ubuntu/intchains/test/linux/arch/riscv/include/asm/sparsemem.h#L8-L13), [sparse.c:505-587](file:///home/ubuntu/intchains/test/linux/mm/sparse.c#L505-L587)）**：
   - 平台定义 `SECTION_SIZE_BITS = 27`，即每 `128 MiB`（`32,768` 页）为一个物理 Section；
   - Real 16G No-Interleave 存在 `128` 个真实 Section（Bank 0: `8..15` 共 8 个；Bank 1: `40..95` 共 56 个；Bank 2: `160..223` 共 64 个）。若没有 `SPARSEMEM_EXTREME`，仅给 `3G + 8G = 11 GiB` 地址空洞补齐 `struct page`（`64 B/页`）就要白白浪费 **`176 MiB` 物理内存**！而 `sparse_init()` 只对 `for_each_present_section_nr` 的 `128` 个存在 Section 调用 `__populate_section_memmap()`（[sparse-vmemmap.c:452-473](file:///home/ubuntu/intchains/test/linux/mm/sparse-vmemmap.c#L452-L473)），精确消耗 **`128 × 2 MiB = 256 MiB`**。
   - **实机日志破案**：`journalctl -k` 中的 `On node 0, zone DMA32: 512 pages in unavailable ranges` 正是因为 **Section 8**（`0x4000_0000..0x47ff_ffff`）起始处前 `2 MiB`（`0x4000_0000..0x401f_ffff` = **512 页**）不在 `/memory` 节点中！
2. **Zone 边界划分实况（[init.c:74-84](file:///home/ubuntu/intchains/test/linux/arch/riscv/mm/init.c#L74-L84), [mm_init.c:1792-1869](file:///home/ubuntu/intchains/test/linux/mm/mm_init.c#L1792-L1869)）**：
   - `max_zone_pfns[ZONE_DMA32] = PFN_DOWN(4 GiB)`，于是 `DMA32` 覆盖 `[0x4020_0000 .. 0xffff_ffff]`（`/proc/zoneinfo` 实测 `spanned=785920`, `present=261632` = `1022 MiB`, `managed=240716`, `cma=32768` = `128 MiB`）；
   - `Normal` 覆盖 `[0x1_0000_0000 .. 0x6_ffff_ffff]`（`/proc/zoneinfo` 实测 `spanned=6291456` = `24 GiB`, `present=3932160` = `15 GiB`, `managed=2282931`）；
   - 总管理页数 = `240,704 + 2,282,931`（随微调 ~12 页波动）= `2,523,635` 页 × `4 KiB` = **`10,094,540 KiB`** —— 与实机 `free -m` / `/proc/meminfo` 的 `MemTotal` **一字不差**！

---

## 三、Stage 2：物理交割与 Buddy / PCP / CMA / Compaction（实测 `pagetypeinfo`）

1. **`memblock_free_all()`（[memblock.c:2174](file:///home/ubuntu/intchains/test/linux/mm/memblock.c#L2174)）物理交割**：
   - `free_low_memory_core_early()`（`:2126`）先调用 `memmap_init_reserved_pages()` 将 `tacosysmem`、`npumem`、Kernel Image、vmemmap 全部打上 `PG_reserved`；再经 `for_each_free_mem_range()` 对可用空洞调用 `__free_pages_core()`（[page_alloc.c:1287-1321](file:///home/ubuntu/intchains/test/linux/mm/page_alloc.c#L1287-L1321)）清除 `PG_reserved` 并送入 `free_area[0..10]`。
   - **实机 `/proc/pagetypeinfo` 印证（`192.168.59.207` `MES20-16A`）**：
     - 实机存在 `Order 0 ~ 10` 共 11 阶（验证 **`MAX_ORDER = 10`**，`Page block order: 9`, `512 pages = 2 MiB / block`）；
     - `ZONE_DMA32` 下 **`CMA` 恰好有 `64` 个 PageBlock**（`64 × 2 MiB = 128 MiB`）；`ZONE_NORMAL` 下有 `7,600` 个 `Movable` block、`62` 个 `Unmovable` block、`18` 个 `Reclaimable` block，且 `Order 10` (`4 MiB`) 高阶整块多达 `2,120` 个！
2. **Buddy 分配、PCP 缓存与异或合并**：
   - 快路径：`__alloc_pages()` ([page_alloc.c:4390](file:///home/ubuntu/intchains/test/linux/mm/page_alloc.c#L4390)) → `get_page_from_freelist()` (`:3047`) 校验水位 `WMARK_LOW` 后，`order <= 3` 走 per-CPU `rmqueue_pcplist()`；否则走 `__rmqueue_smallest()` + `expand()` 对半劈裂；
   - 释放合并：`__free_one_page()` ([page_alloc.c:763-842](file:///home/ubuntu/intchains/test/linux/mm/page_alloc.c#L763-L842)) 用 `buddy_pfn = pfn ^ (1 << order)` 向上升阶合并；
   - **CMA 迁移让位**：[cma.c:429-529](file:///home/ubuntu/intchains/test/linux/mm/cma.c#L429-L529) `cma_alloc()` 置位 bitmap 后调 `alloc_contig_range()` 隔离并迁移正在借用 CMA 块的 `Movable` 页；若高阶分配遇到外部碎片，[compaction.c:2380](file:///home/ubuntu/intchains/test/linux/mm/compaction.c#L2380) `compact_zone()` 双指针清扫重整。

---

## 四、Stage 3：SLUB / `vmalloc` / `ioremap` / `percpu` / `genalloc` 与玄铁 PTE 属性

1. **SLUB / `vmalloc` / `percpu` / `genalloc` 实机表现**：
   - **SLUB** ([slub.c:3095-3481](file:///home/ubuntu/intchains/test/linux/mm/slub.c#L3095-L3481))：实机空闲态 `/proc/meminfo` 显示 `Slab: 68396 kB` (`SReclaimable: 25840 kB`, `SUnreclaim: 42556 kB`)；
   - **`vmalloc` + `ioremap`** ([vmalloc.c:3235-3361](file:///home/ubuntu/intchains/test/linux/mm/vmalloc.c#L3235-L3361))：实机位于 Sv48 `0xffff_8f80_0000_0000` 起 **`32 TiB`** 虚拟窗（`/proc/meminfo` 见 `VmallocTotal: 34359738368 kB`）；`/proc/vmallocinfo` 实证内核线程栈 (`kernel_clone` `pages=4` = `16 KiB + 4 KiB guard = 20480 B`) 与外设时钟/PWM/PINCTRL 寄存器 `ioremap_prot` (`0xd2f08000`, `0xc2f08000`, `0xe400c000` 等) 全部落在此处；
   - **`percpu`**：8 核每核 `19 pages` (`76 KiB/core`)，`Percpu: 2240~2336 kB`；
   - **`genalloc`**：管理片上 SRAM 以及 `carveout_heap.c` `4 GiB - 4 KiB` 静态保留区。
2. **玄铁 C920 `ALT_SVPBMT` 页表高 5 位 `[63:59]`（[pgtable-64.h:74-165](file:///home/ubuntu/intchains/test/linux/arch/riscv/include/asm/pgtable-64.h#L74-L165)）**：
   - `PMA` (`01110` 置于 `[63:59]`)：开启 L1/L2 Cache 与原子指令支持；
   - `NC` (`00000`，`pgprot_writecombine`)：Bypass Cache 允许写合并；在 `dmabufheap_force_uncache.dtbo` 开启时，所有 `/dev/dma_heap/carveout-heap` 用户态映射均用此属性；**注意：对 NC 内存执行 RISC-V `amo`/`lr.sc` 或 `futex` 将直接触发硬件异常**；
   - `IO` (`10000`，`pgprot_noncached`)：强序器件访问，用于所有 MMIO `ioremap`。

---

## 五、Stage 4–5：进程虚存（Maple Tree + Per-VMA Lock）、缺页与回收/MemCG/OOM

1. **进程 VMA 与缺页快路径**：
   - `mmap_region()` ([mmap.c:2662](file:///home/ubuntu/intchains/test/linux/mm/mmap.c#L2662)) 将 VMA 写入 **`mm->mm_mt` Maple Tree**；
   - 硬件触发缺页后，`handle_page_fault()` ([fault.c:233-388](file:///home/ubuntu/intchains/test/linux/arch/riscv/mm/fault.c#L233-L388)) 因 `CONFIG_PER_VMA_LOCK=y` 先走 `lock_vma_under_rcu()` ([memory.c:5431](file:///home/ubuntu/intchains/test/linux/mm/memory.c#L5431)) 无阻塞加锁，经 `handle_mm_fault()` (`:5255`) 在 **Sv48** 下依次分配 PGD→P4D/PUD→PMD→PTE，最终在 `handle_pte_fault()` (`:4947`) 分流：
     - 首读匿名页 → `do_anonymous_page()` (`:4067`) 映射全局 `empty_zero_page`；
     - 首写匿名页 → 从 Buddy `MIGRATE_MOVABLE` 取零页、`mem_cgroup_charge()` 记账、`folio_add_new_anon_rmap()` 建反向映射并挂 LRU；
     - `fork()` 写入 → `do_wp_page()` (`:3338`) 按引用数决定 `wp_page_reuse()` 或 `wp_page_copy()` 写时复制；
     - 文件映射 → `filemap_fault()` ([filemap.c:3255](file:///home/ubuntu/intchains/test/linux/mm/filemap.c#L3255)) 查 `i_pages` XArray Folio 缓存。
2. **页面回收、RMAP、MemCG 与 OOM**：
   - 跌破 `WMARK_LOW` 时 `kswapd()` ([vmscan.c:7713](file:///home/ubuntu/intchains/test/linux/mm/vmscan.c#L7713)) → `balance_pgdat()` (`:7391`) → `shrink_lruvec()` (`:6273`)；因 `config-6.6.0-tps` 未启用 `CONFIG_LRU_GEN`（MGLRU），运行态走传统双链 LRU，依靠 `folio_referenced()` ([rmap.c:897](file:///home/ubuntu/intchains/test/linux/mm/rmap.c#L897)) 与 `try_to_unmap()` (`:1796`) 反查并摘除 PTE；
   - MemCG v2 经 `try_charge_memcg()` ([memcontrol.c:2637](file:///home/ubuntu/intchains/test/linux/mm/memcontrol.c#L2637)) 执行 `memory.high` 节流与 `memory.max` 同步回收；耗尽时由 `out_of_memory()` ([oom_kill.c:1103](file:///home/ubuntu/intchains/test/linux/mm/oom_kill.c#L1103)) 击杀进程并触发 `oom_reaper`。

---

## 六、Stage 6：EA6530 异构硬件内存闭环（`tacosysmem` / `vip_npu` / `dma_proxy` / `CMA`）

EA6530 未启用通用 `CONFIG_IOMMU_SUPPORT`，但多媒体编解码、AXI DMAC 与双核 NPU 的地址域约束极其严苛，软件架构围绕保留内存打造了 4 层闭环：
1. **`tacosysmem` (`carveout_heap.c` + `libdmabufheap` + `taco-sys`)**：
   - 设备树标注 `compatible = "carved-out"`，硬件编码器输入/输出寄存器共享高 32 位，因此要求全部 Carveout 缓冲区落在同一 `4 GiB` 段且低 32 位不能为 `0` —— 默认 `6g.dtbo` 将其置于 `0x0005_0000_1000 ~ 0x0005_ffff_ffff` `[4 GiB - 4 KiB]`；
   - 启动期 `carveout_heap_init()` ([carveout_heap.c:755-781](file:///home/ubuntu/intchains/test/linux/drivers/dma-buf/heaps/carveout_heap.c#L755-L781)) 将物理区间注入 `gen_pool`，暴露 `/dev/dma_heap/carveout-heap`（配合 `dmabufheap_force_uncache.dtbo` 强制走 `pgprot_writecombine`）与 `/dev/dma_heap/carveout-heap-cacheable`（走 PMA Cacheable），并维护 `carveout_phys_map` XArray 支持跨进程物理地址反查与一致属性继承；用户态经 [BufferAllocator.cpp](file:///home/ubuntu/intchains/test/packages/libdmabufheap/BufferAllocator.cpp) 与 [taco_sys_api.c](file:///home/ubuntu/intchains/test/packages/taco-sys/src/taco_sys_api.c) 获取与管理句柄。
2. **`vip_npu` (`linux,npu` → `vipcore.ko`)**：
   - [ea65xx.dtsi:1937](file:///home/ubuntu/intchains/test/linux/arch/riscv/boot/dts/tps/ea65xx.dtsi#L1937) 将 `memory-region = <&npumem>` 绑定至 NPU 设备；
   - `vipcore.ko` 探测入口 **`vendor_adjust_param()`**（[vip_drv_device_platform.c:278-329](file:///home/ubuntu/intchains/test/packages/viplite-9200o/vip_drv/src/os/linux/vendor/tps/vip_drv_device_platform.c#L278-L329)）读取 `res.start` 与 `resource_size(&res)`（`192.168.59.207` 实机 `0x0001_8000_0000`, `2 GiB`），装配进 `ALLOCATOR_NAME_HEAP_EXCLUSIVE`；当 NPU 导入外部 DMA-BUF 时，[vip_drv_mem_allocator_common.c:451-468](file:///home/ubuntu/intchains/test/packages/viplite-9200o/vip_drv/src/os/linux/allocator/vip_drv_mem_allocator_common.c#L451-L468) 走 `follow_pfn()` + `pfn_to_page()` 建立 NPU 自研页表（再次印证为什么 `carveout-heap` 与 `linux,npu` 必须有 `vmemmap struct page` 而不能加 `no-map`）。
3. **`dma_proxy`（[dma-proxy.c:81-120, 470-486](file:///home/ubuntu/intchains/test/linux/drivers/dma/tps-axi-dmac/dma-proxy.c#L81-L120)）**：
   - `probe` 扫描 `carved-out` 节点得到合法范围 `[0x5_0000_1000, 0x6_0000_0000)`；用户态搬移数据时，经 `dma_proxy_uva_to_phys()` (`pin_user_pages_fast` + `page_to_phys`) 反解物理地址并经 `dma_proxy_check_carveout()` 校验不越界后驱使片上 AXI DMAC 执行零拷贝搬运。
4. **为什么三者（`carveout-heap`、`linux,npu`、`linux,cma`）分工不可相互替代？**
   - 详细硬件/驱动对照专题请直达 [dma-heap-guide/index.html](file:///home/ubuntu/intchains/test/dma-heap-guide/index.html) 与 [dma_heap_deep_dive.md](file:///home/ubuntu/intchains/test/dma-heap-guide/dma_heap_deep_dive.md)。

---

## 七、扩展版 Code Graph 查询与本地导航资源

已将 `boot_ea6530`、`drivers_ea6530` 与 `dts_ea6530` 合入本机索引，可随时离线检索上电至运行时全部调用链：
```bash
# 1. CodeGraph CLI 查询跨引导与运行时符号
/tmp/codegraph-local/node_modules/.bin/codegraph explore "spl_board_init apply_memory_overrides setup_bootmem vendor_adjust_param" /home/ubuntu/intchains/test/linux-mm-guide/linux-mm-src

# 2. Python 查询 SQLite 全库（7,456 节点 / 18,672 边）
python3 -c '
import sqlite3
db = sqlite3.connect("/home/ubuntu/intchains/test/linux-mm-guide/linux-mm-src/.codegraph/codegraph.db")
for fn in ("spl_board_init", "apply_memory_overrides", "fdt_reserved_memory_fixup", "setup_vm", "vendor_adjust_param"):
    print(fn, "->", db.execute("""
      SELECT DISTINCT e.line, t.name, t.file_path, t.start_line
      FROM edges e JOIN nodes s ON e.source=s.id JOIN nodes t ON e.target=t.id
      WHERE e.kind="calls" AND s.name=? AND t.file_path!="" ORDER BY e.line
    """, (fn,)).fetchall())
'
```
- 总导航门户：[linux-mm-guide/index.html](file:///home/ubuntu/intchains/test/linux-mm-guide/index.html)
- 真实 EA6530 + QEMU 交互探索器（含 SKU 切换与 T0-T5 启动栈）：[linux_mm_full_explorer.html](file:///home/ubuntu/intchains/test/linux-mm-guide/linux_mm_full_explorer.html)
- 更新版 Graphify 图谱（6,642 节点 / 18,799 边 / 179 社区）：[graph.html](file:///home/ubuntu/intchains/test/linux-mm-guide/linux-mm-src/graphify-out/graph.html) | [GRAPH_REPORT.md](file:///home/ubuntu/intchains/test/linux-mm-guide/linux-mm-src/graphify-out/GRAPH_REPORT.md)
- 雷神同步资产（QEMU `memblock=debug` 基线）：[leishen-sync/memlab-real/index.html](file:///home/ubuntu/intchains/test/linux-mm-guide/leishen-sync/memlab-real/index.html)
