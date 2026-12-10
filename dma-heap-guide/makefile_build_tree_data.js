// =====================================================================
// VERBATIM MAKEFILE x KCONFIG x LINK TARGET BUILD TREE DATA
// Derived 1:1 from:
//   - linux/Makefile & linux/Kbuild
//   - linux/drivers/Makefile, linux/drivers/dma-buf/Makefile, .../heaps/Makefile
//   - linux/drivers/base/Makefile, linux/drivers/char/Makefile, linux/fs/Makefile
//   - output/current/products/configs/linux_defconfig (taco_dk/ea65xx)
//   - output/current/.config & configs/taco_debian_desktop_defconfig
//   - packages/libdmabufheap/CMakeLists.txt & libenc24 / viplite-9200o Makefiles
// =====================================================================
window.MAKEFILE_BUILD_TREE_DATA = {
  profile: {
    product: 'taco_dk / ea65xx (ubuntu-24.04_server · RISC-V 64)',
    defconfig: 'output/current/products/configs/linux_defconfig',
    br2Config: 'output/current/.config',
    rootLinkChain: '各 *.c → *.o → <dir>/built-in.a → ./built-in.a → vmlinux.a → vmlinux.o → vmlinux (及 *.ko / libdmabufheap.so)',
    gitBase: 'linux base 0083f8251 (init linux for c920) → HEAD',
    summaryNote: '注：编译状态由真实 Makefile + Kconfig + defconfig 决定；代码来源（Linux原生0修改 / 公司团队修改 / 公司团队新增）严格由真实 git diff 0083f8251..HEAD 统计。'
  },
  collectors: [
    {
      id: 'heaps_a',
      title: 'drivers/dma-buf/heaps/built-in.a',
      shortTitle: 'dma-buf/heaps/built-in.a\n[3/3 .o 编译]',
      badge: '3/3 编译 · 内建链接',
      color: 0x10b981,
      parent: 'dmabuf_a',
      loc: 'linux/drivers/dma-buf/heaps/Makefile:1-4',
      desc: '按 Makefile 从上到下精确链接顺序写入 built-in.a（直接决定 Minor 0..3 分配次序）：carveout_heap.o [BSP定制] → system_heap.o → cma_heap.o！'
    },
    {
      id: 'dmabuf_a',
      title: 'drivers/dma-buf/built-in.a',
      shortTitle: 'dma-buf/built-in.a\n[9编·9灰 + heaps/]',
      badge: '9/18 文件 + heaps/ (9 灰跳过)',
      color: 0x0ea5e9,
      parent: 'vmlinux',
      loc: 'linux/drivers/dma-buf/Makefile:1-19',
      desc: '通过 DMABUF_HEAPS=y / SYNC_FILE=y / TEE=y 反向 select DMA_SHARED_BUFFER 进入编译。除 6 个 obj-y 外，编入 dma-heap.o、sync_file.o 与 dma-buf-proc.o (Kconfig default y if PROC_FS)；sw_sync/udmabuf/sysfs-stats/5个selftest 共 9 个 .c 文件未编译(灰)。'
    },
    {
      id: 'base_a',
      title: 'drivers/base/built-in.a',
      shortTitle: 'drivers/base/built-in.a\n[25编+3子dir · 10灰]',
      badge: '25 编译+3子目录 (10 .c 灰)',
      color: 0x38bdf8,
      parent: 'vmlinux',
      loc: 'linux/drivers/base/Makefile:4-36',
      desc: '包含 map.o (cdev_map 哈希表核心)、devtmpfs.o (/dev 自动节点守护)、core.o/class.o/bus.o/dd.o 等 25 个 .c 及 regmap/power/firmware_loader 子目录；auxiliary/isa/node/memory/hypervisor/trace 等 10 个 .c 未编译(灰)。'
    },
    {
      id: 'char_a',
      title: 'drivers/char/built-in.a',
      shortTitle: 'drivers/char/built-in.a\n[4编+hw_random · 25灰]',
      badge: '4 编译+hw_random/ (25 .c 灰)',
      color: 0x06b6d4,
      parent: 'vmlinux',
      loc: 'linux/drivers/char/Makefile:6-46',
      desc: '实际仅编入 mem.o (Major 1)、misc.o (Major 10 /dev/carveout-lookup)、random.o、virtio_console.o 与 hw_random/；同目录下 25 个传统 PC/SPARC/PowerPC/ISA .c 驱动全部灰色未编译。'
    },
    {
      id: 'fs_a',
      title: 'fs/built-in.a (VFS 核心 + 启用文件系统)',
      shortTitle: 'fs/built-in.a\n[VFS obj-y + 活跃FS]',
      badge: 'VFS core obj-y + 活跃 FS (多 FS 灰)',
      color: 0xa78bfa,
      parent: 'vmlinux',
      loc: 'linux/fs/Makefile:10-131',
      desc: '编入 open.o、char_dev.o (chrdev_open/cdev_add)、dcache.o、inode.o、namei.o、file.o、anon_inodes.o 等全部 VFS 核心与 proc/sysfs/kernfs/ramfs/ext4/btrfs/tmpfs/hugetlbfs/nfs/overlayfs；dax.o/direct-io.o/userfaultfd.o 及 xfs/ntfs3/f2fs/erofs 等均灰显未编译。'
    },
    {
      id: 'vmlinux',
      title: 'vmlinux (./built-in.a → vmlinux.a → zImage)',
      badge: '最终内核映像链接目标',
      color: 0xf59e0b,
      parent: null,
      loc: 'linux/Makefile:1116-1166 & linux/Kbuild:79-99',
      desc: 'Linux Kbuild 先把各子目录 built-in.a 汇总成顶层 ./built-in.a (ar cDPrST 生成 vmlinux.a)，再通过 scripts/Makefile.vmlinux_o 与 scripts/Makefile.vmlinux 链接生成最终 RISCV64 vmlinux 与 zImage。'
    },
    {
      id: 'ext_ko_so',
      title: '外部 .ko 模块 & 用户态 libdmabufheap.so',
      shortTitle: '外部 .ko & libdmabufheap.so\n[hwenc/vipcore + CMake]',
      badge: '.ko + libdmabufheap.so + tests',
      color: 0xf43f5e,
      parent: null,
      loc: 'packages/libdmabufheap/CMakeLists.txt & libenc24/viplite',
      desc: '内核之外独立编译目标：① hwenc.ko (hx280enc.o M240) 与 vipcore.ko (M199) 通过 obj-m 构建可加载 .ko；② packages/libdmabufheap 由 CMake 编出 BufferAllocator.cpp.o + Wrapper.cpp.o → libdmabufheap.so/.a 与 examples/tests。'
    }
  ],
  dirs: [
    {
      id: 'dir_heaps',
      name: 'linux/drivers/dma-buf/heaps/',
      makefile: 'drivers/dma-buf/heaps/Makefile',
      trigger: 'drivers/dma-buf/Makefile:5 [CONFIG_DMABUF_HEAPS=y]',
      collector: 'heaps_a',
      defaultExpanded: true,
      desc: 'DMA-Heap 具体内存堆实现目录（3 个 .c 全部编译，链接顺序直接决定 /dev/dma_heap/* 次设备号）。',
      files: [
        { name: 'carveout_heap.c', obj: 'carveout_heap.o', compiled: true, kind: 'bsp', prov: 'added', gitDiff: 'A (+783行 · commits 3a7bb314a..ce5f6c393)', collector: 'heaps_a', cfg: 'CONFIG_DMABUF_HEAPS_CARVEOUT=y', mkLine: 'heaps/Makefile:2', defLine: 'linux_defconfig:335', note: '【公司完全新增】Linux 主线原无此文件！首个链接，注册 carveout-heap(250:0)、carveout-heap-cacheable(250:1) 及 misc 节点 /dev/carveout-lookup(10:126)。' },
        { name: 'system_heap.c', obj: 'system_heap.o', compiled: true, kind: 'builtin', prov: 'modified', gitDiff: 'M (+2/-2行 · commit 244957040)', collector: 'heaps_a', cfg: 'CONFIG_DMABUF_HEAPS_SYSTEM=y', mkLine: 'heaps/Makefile:3', defLine: 'linux_defconfig:336', note: '【公司修改】在 Linux 原生 system_heap.c 基础上改动 allocate 签名（u32 fd_flags, u64 heap_flags），第 2 个链接创建 /dev/dma_heap/system(250:2)。' },
        { name: 'cma_heap.c', obj: 'cma_heap.o', compiled: true, kind: 'builtin', prov: 'modified', gitDiff: 'M (+22行 · cma_heap_get_phys_addr等)', collector: 'heaps_a', cfg: 'CONFIG_DMABUF_HEAPS_CMA=y', mkLine: 'heaps/Makefile:4', defLine: 'linux_defconfig:337', note: '【公司修改】在 Linux 原生 cma_heap.c 基础上新增 cma_heap_get_phys_addr() 与 allocate 签名适配，第 3 个链接创建 /dev/dma_heap/linux,cma(250:3)。' }
      ]
    },
    {
      id: 'dir_dmabuf',
      name: 'linux/drivers/dma-buf/',
      makefile: 'drivers/dma-buf/Makefile',
      trigger: 'drivers/Makefile:82 [CONFIG_DMA_SHARED_BUFFER selected by DMABUF_HEAPS=y]',
      collector: 'dmabuf_a',
      defaultExpanded: true,
      desc: 'DMA-BUF 核心子系统：全目录共 18 个 .c，当前实板配置精确编译其中 9 个（+ heaps/），其余 9 个 .c（调试/测试/udmabuf/sysfs统计）灰显未编译！其中 dma-buf-proc.c 为公司新增，dma-buf.c / dma-heap.c 有公司修改，其余 15 文件为 Linux 原生 0 修改。',
      files: [
        { name: 'dma-buf.c', obj: 'dma-buf.o', compiled: true, kind: 'builtin', prov: 'modified', gitDiff: 'M (+180行 · PHYS/SUBFD ioctl & proc钩子)', collector: 'dmabuf_a', cfg: 'obj-y (DMA_SHARED_BUFFER=y)', mkLine: 'dma-buf/Makefile:2', defLine: 'Kconfig:7,92 select', note: '【公司修改】在 Linux 原生 dma-buf.c 上新增 DMA_BUF_IOCTL_PHYS、DMA_BUF_IOCTL_SUBFD_CREATE 及 dma_buf_proc 统计钩子。' },
        { name: 'dma-heap.c', obj: 'dma-heap.o', compiled: true, kind: 'builtin', prov: 'modified', gitDiff: 'M (+197行 · find/put/total_size & /dev/umap)', collector: 'dmabuf_a', cfg: 'CONFIG_DMABUF_HEAPS=y', mkLine: 'dma-buf/Makefile:4', defLine: 'linux_defconfig:333', note: '【公司修改】在 Linux 原生 dma-heap.c 上扩展 dma_heap_find()/put()/total_size() 与 /dev/umap 统计。' },
        { name: 'dma-fence.c (+array/chain/unwrap/resv · 共5文件)', short: 'dma-fence*.c (5个)', cnt: 5, obj: 'dma-fence*.o + dma-resv.o', shortObj: 'dma-fence*.o(5)', compiled: true, kind: 'builtin', prov: 'upstream', gitDiff: '0 修改 (与 base 0083f8251 完全一致)', collector: 'dmabuf_a', cfg: 'obj-y (共 5 个 .c→.o)', mkLine: 'dma-buf/Makefile:2-3', defLine: 'obj-y 必编', note: '【Linux 原生 0 修改】dma-fence.c、array、chain、unwrap、dma-resv.c 全部 5 个无条件 obj-y 文件均未做任何公司修改。' },
        { name: 'sync_file.c', obj: 'sync_file.o', compiled: true, kind: 'builtin', prov: 'upstream', gitDiff: '0 修改 (与 base 0083f8251 完全一致)', collector: 'dmabuf_a', cfg: 'CONFIG_SYNC_FILE=y', mkLine: 'dma-buf/Makefile:6', defLine: 'linux_defconfig:338', note: '【Linux 原生 0 修改】主线显式同步 fence fd 支持。' },
        { name: 'dma-buf-proc.c (+dma-buf-proc.h)', short: 'dma-buf-proc.c', obj: 'dma-buf-proc.o', compiled: true, kind: 'bsp', prov: 'added', gitDiff: 'A (+902行 .c / +29行 .h · 679ce1272..4e4bdfe82)', collector: 'dmabuf_a', cfg: 'CONFIG_DMABUF_PROC_INFO (default y if PROC_FS)', mkLine: 'dma-buf/Makefile:10', defLine: 'dma-buf/Kconfig:118', note: '【公司完全新增】Linux 主线原无此文件！通过 Kconfig default y if PROC_FS 自动激活，提供 /proc/dma_buf/bufinfo 账本统计。' },
        { name: 'sw_sync.c & sync_debug.c (2个未编译)', short: 'sw_sync.c + sync_debug.c', cnt: 2, obj: null, compiled: false, kind: 'uncompiled', prov: 'upstream', gitDiff: '0 修改 (未编译)', collector: null, cfg: 'CONFIG_SW_SYNC [n · default n]', mkLine: 'dma-buf/Makefile:7', defLine: '未在 defconfig 开启', note: '【Linux 原生 · 未编译灰项】软件模拟时间轴同步测试接口，实板关闭未编入 vmlinux。' },
        { name: 'udmabuf.c', obj: null, compiled: false, kind: 'uncompiled', prov: 'upstream', gitDiff: '0 修改 (未编译)', collector: null, cfg: 'CONFIG_UDMABUF [n · default n]', mkLine: 'dma-buf/Makefile:8', defLine: '未在 defconfig 开启', note: '【Linux 原生 · 未编译灰项】QEMU memfd 转 dmabuf 杂项驱动，实板未启用。' },
        { name: 'dma-buf-sysfs-stats.c', obj: null, compiled: false, kind: 'uncompiled', prov: 'upstream', gitDiff: '0 修改 (未编译)', collector: null, cfg: 'CONFIG_DMABUF_SYSFS_STATS [n]', mkLine: 'dma-buf/Makefile:9', defLine: '未在 defconfig 开启', note: '【Linux 原生 · 未编译灰项】Android 废弃 sysfs 统计，当前使用公司新增的 dma-buf-proc.o 替代。' },
        { name: 'selftest.c + 4个 st-dma-*.c (5个未编译)', short: 'selftest.c + 4×st-*.c', cnt: 5, obj: null, compiled: false, kind: 'uncompiled', prov: 'upstream', gitDiff: '0 修改 (未编译)', collector: null, cfg: 'CONFIG_DMABUF_SELFTESTS [n · default n]', mkLine: 'dma-buf/Makefile:12-19', defLine: '未在 defconfig 开启', note: '【Linux 原生 · 未编译灰项】合包 dmabuf_selftests.o 的 5 个内核自测文件全部未参与编译。' }
      ]
    },
    {
      id: 'dir_base',
      name: 'linux/drivers/base/',
      makefile: 'drivers/base/Makefile',
      trigger: 'drivers/Makefile:79 [obj-y]',
      collector: 'base_a',
      defaultExpanded: false,
      desc: '驱动核心模型目录（全目录 0 公司修改，100% Linux 原生）：编入 map.o/devtmpfs.o/core.o 等 25 个 .c 及 3 子目录；10 个非本架构 .c 灰显跳过。',
      files: [
        { name: 'map.c', obj: 'map.o', compiled: true, kind: 'builtin', prov: 'upstream', gitDiff: '0 修改 (git diff 0083f8251..HEAD 为空)', collector: 'base_a', cfg: 'obj-y', mkLine: 'drivers/base/Makefile:6', defLine: 'obj-y 必编', note: '【Linux 原生 0 修改】kobj_map / struct probe 核心实现（全局 cdev_map 哈希桶机制来源）。' },
        { name: 'devtmpfs.c', obj: 'devtmpfs.o', compiled: true, kind: 'builtin', prov: 'upstream', gitDiff: '0 修改 (git diff 0083f8251..HEAD 为空)', collector: 'base_a', cfg: 'CONFIG_DEVTMPFS=y', mkLine: 'drivers/base/Makefile:11', defLine: 'linux_defconfig:100', note: '【Linux 原生 0 修改】devtmpfsd 内核守护线程与 handle_create，负责在 /dev 长出字符设备节点。' },
        { name: 'core.c / bus.c / dd.c / class.c / driver.c 等 19个obj-y', short: 'core.c..swnode.c (19 obj-y)', cnt: 19, obj: 'core.o ... swnode.o (共19个)', shortObj: '19个 obj-y .o', compiled: true, kind: 'builtin', prov: 'upstream', gitDiff: '0 修改 (整目录 drivers/base/ 无公司提交)', collector: 'base_a', cfg: 'obj-y', mkLine: 'drivers/base/Makefile:4-9', defLine: 'obj-y 必编', note: '【Linux 原生 0 修改】device_create()、class_create()、kset/kobject 等驱动框架根基。' },
        { name: 'module.c + pinctrl.c + soc.c + arch_topology.c (4个)', short: 'module/pinctrl/soc/topo(4)', cnt: 4, obj: 'module.o / pinctrl.o / soc.o / arch_topology.o', shortObj: '4个 .o', compiled: true, kind: 'builtin', prov: 'upstream', gitDiff: '0 修改 (Linux 原生)', collector: 'base_a', cfg: 'MODULES=y & PINCTRL=y & RISCV/OTP select', mkLine: 'drivers/base/Makefile:17-26', defLine: 'linux_defconfig:50,210 & Kconfig select', note: '【Linux 原生 0 修改】经由 defconfig 与 NVMEM_PUFS_OTP / ARCH_TPS 反向 select 激活的 4 个对象。' },
        { name: 'power/ & regmap/ & firmware_loader/ (3子目录)', short: 'power/ regmap/ fw_loader/', cnt: 3, obj: 'built-in.a (子目录递归)', shortObj: '3子dir built-in.a', compiled: true, kind: 'builtin', prov: 'upstream', gitDiff: '0 修改 (Linux 原生)', collector: 'base_a', cfg: 'PM=y / REGMAP select / FW_LOADER=y', mkLine: 'drivers/base/Makefile:12,14,21', defLine: 'Kconfig select / default y', note: '【Linux 原生 0 修改】电源域 domain.o、regmap-i2c.o、固件加载 main.o。' },
        { name: 'auxiliary.c', obj: null, compiled: false, kind: 'uncompiled', prov: 'upstream', gitDiff: '0 修改 (未编译)', collector: null, cfg: 'CONFIG_AUXILIARY_BUS [n]', mkLine: 'drivers/base/Makefile:10', defLine: '无人 select', note: '【Linux 原生 · 未编译灰项】辅助虚拟总线未被板卡驱动选中。' },
        { name: 'isa.c / node.c / memory.c / hypervisor.c / arch_numa.c', short: 'isa/node/memory/hyp/numa(5)', cnt: 5, obj: null, compiled: false, kind: 'uncompiled', prov: 'upstream', gitDiff: '0 修改 (未编译)', collector: null, cfg: 'ISA/NUMA/HOTPLUG/HYP=n', mkLine: 'drivers/base/Makefile:13,15,16,20,27', defLine: '非 SMP NUMA/x86 ISA 特性', note: '【Linux 原生 · 未编译灰项】5 个非 RISC-V/非 NUMA 平台总线文件跳过。' },
        { name: 'physical_location.c / devcoredump.c / platform-msi.c / trace.c', short: 'acpi_loc/coredump/msi/trace(4)', cnt: 4, obj: null, compiled: false, kind: 'uncompiled', prov: 'upstream', gitDiff: '0 修改 (未编译)', collector: null, cfg: 'ACPI/COREDUMP/MSI/TRACING=n', mkLine: 'drivers/base/Makefile:24,25,28,36', defLine: '# CONFIG_FTRACE is not set', note: '【Linux 原生 · 未编译灰项】因 ACPI/FTRACE 关闭，这 4 个 .c 与 test/ 不编译。' }
      ]
    },
    {
      id: 'dir_char',
      name: 'linux/drivers/char/',
      makefile: 'drivers/char/Makefile',
      trigger: 'drivers/Makefile:64 [obj-y]',
      collector: 'char_a',
      defaultExpanded: false,
      desc: '传统字符设备目录（共 29 个 .c）：仅 mem.c 被公司修改过（RISC-V mmap 缓存属性），其余 misc.c/random.c/virtio_console.c 与 25 个灰显驱动全部为 Linux 原生 0 修改！',
      files: [
        { name: 'mem.c', obj: 'mem.o', compiled: true, kind: 'builtin', prov: 'modified', gitDiff: 'M (+10/-1行 · commits 7efab7e35 & d16783705)', collector: 'char_a', cfg: 'obj-y (Major 1)', mkLine: 'drivers/char/Makefile:6', defLine: 'obj-y 必编', note: '【公司修改】在 Linux 原生 mem.c 中修改 RISC-V phys_mem_access_prot（!pfn_valid 走 noncached，O_SYNC 走 writecombine）。' },
        { name: 'random.c', obj: 'random.o', compiled: true, kind: 'builtin', prov: 'upstream', gitDiff: '0 修改 (Linux 原生)', collector: 'char_a', cfg: 'obj-y', mkLine: 'drivers/char/Makefile:6', defLine: 'obj-y 必编', note: '【Linux 原生 0 修改】内核熵池 /dev/random 与 /dev/urandom。' },
        { name: 'misc.c', obj: 'misc.o', compiled: true, kind: 'builtin', prov: 'upstream', gitDiff: '0 修改 (Linux 原生)', collector: 'char_a', cfg: 'obj-y (Major 10)', mkLine: 'drivers/char/Makefile:8', defLine: 'obj-y 必编', note: '【Linux 原生 0 修改】全局 Major 10 misc 杂项字符总线框架（/dev/carveout-lookup 依赖它注册）。' },
        { name: 'virtio_console.c', obj: 'virtio_console.o', compiled: true, kind: 'builtin', prov: 'upstream', gitDiff: '0 修改 (Linux 原生)', collector: 'char_a', cfg: 'CONFIG_VIRTIO_CONSOLE=y', mkLine: 'drivers/char/Makefile:10', defLine: 'linux_defconfig:192', note: '【Linux 原生 0 修改】QEMU 虚拟控制台驱动 (/dev/hvc*)。' },
        { name: 'hw_random/ (rng-core.o + virtio-rng.o)', short: 'hw_random/ (rng-core+virtio)', cnt: 2, obj: 'hw_random/built-in.a', shortObj: 'hw_random/*.o', compiled: true, kind: 'builtin', prov: 'upstream', gitDiff: '0 修改 (Linux 原生)', collector: 'char_a', cfg: 'HW_RANDOM=y & HW_RANDOM_VIRTIO=y', mkLine: 'drivers/char/Makefile:27', defLine: 'linux_defconfig:193-194', note: '【Linux 原生 0 修改】硬件随机数核心框架 + Virtio RNG。' },
        { name: 'hpet.c / lp.c / ppdev.c / nvram.c / ttyprintk.c 等 25 个传统驱动', short: 'hpet/lp/ppdev/nvram/ttyprintk 等(25)', cnt: 25, obj: null, compiled: false, kind: 'uncompiled', prov: 'upstream', gitDiff: '0 修改 (未编译)', collector: null, cfg: 'HPET/PRINTER/PPDEV/NVRAM 等=n', mkLine: 'drivers/char/Makefile:7,9,11-26,28-46', defLine: 'RISC-V 板卡未启用', note: '【Linux 原生 · 未编译灰项】25 个古早 PC/SPARC/ISA .c 驱动及 ipmi/mwave/tpm 均跳过编译。' }
      ]
    },
    {
      id: 'dir_fs',
      name: 'linux/fs/',
      makefile: 'fs/Makefile',
      trigger: 'linux/Kbuild:86 [obj-y]',
      collector: 'fs_a',
      defaultExpanded: false,
      desc: '虚拟文件系统总目录（全目录 git diff 0083f8251..HEAD 0 修改，100% Linux 原生）：VFS 核心与活跃 FS 编入，xfs/ntfs3/dax.c 等灰显跳过。',
      files: [
        { name: 'char_dev.c & open.c & namei.c & dcache.c & inode.c & file.c', short: 'char_dev/open/namei/dcache/inode(37)', cnt: 37, obj: 'char_dev.o + open.o + ... (共37 obj-y)', shortObj: 'VFS 37个 obj-y .o', compiled: true, kind: 'builtin', prov: 'upstream', gitDiff: '0 修改 (整个 fs/ 目录无公司修改)', collector: 'fs_a', cfg: 'obj-y', mkLine: 'fs/Makefile:10-18', defLine: 'obj-y 必编', note: '【Linux 原生 0 修改】字符设备打开链路核心：lookup_fast(dcache) → inode(i_rdev) → chrdev_open → replace_fops！' },
        { name: 'anon_inodes.c', obj: 'anon_inodes.o', compiled: true, kind: 'builtin', prov: 'upstream', gitDiff: '0 修改 (Linux 原生)', collector: 'fs_a', cfg: 'obj-y', mkLine: 'fs/Makefile:25', defLine: 'obj-y 必编', note: '【Linux 原生 0 修改】匿名 inode 文件系统核心，dma_buf_getfile() 通过它发放无路径 fd。' },
        { name: 'proc/ & sysfs/ & kernfs/ & ramfs/ & devpts/ & debugfs/', short: 'proc/sysfs/kernfs/ramfs/debugfs(6)', cnt: 6, obj: '各伪文件系统 built-in.a', shortObj: '伪FS built-in.a', compiled: true, kind: 'builtin', prov: 'upstream', gitDiff: '0 修改 (Linux 原生)', collector: 'fs_a', cfg: 'PROC_FS/SYSFS/DEBUG_FS=y', mkLine: 'fs/Makefile:53-57,73,120', defLine: 'default y & defconfig:412', note: '【Linux 原生 0 修改】/proc/devices、/proc/dma_buf/bufinfo、/sys 与 devtmpfs 挂载支撑。' },
        { name: 'ext4/ & btrfs/ & overlayfs/ & fat/ & nfs/ & ubifs/ & hugetlbfs/', short: 'ext4/btrfs/overlay/vfat/nfs/ubi(7)', cnt: 7, obj: '活跃磁盘/网络文件系统 built-in.a', shortObj: '活跃FS built-in.a', compiled: true, kind: 'builtin', prov: 'upstream', gitDiff: '0 修改 (Linux 原生)', collector: 'fs_a', cfg: 'EXT4/BTRFS/OVERLAY/VFAT/NFS=y', mkLine: 'fs/Makefile:65-123', defLine: 'linux_defconfig:363-387', note: '【Linux 原生 0 修改】EA65xx 实板启用的全部存储与网络文件系统。' },
        { name: 'dax.c & direct-io.c & userfaultfd.c & compat_binfmt_elf.c', short: 'dax/direct-io/uffd/compat_elf(4)', cnt: 4, obj: null, compiled: false, kind: 'uncompiled', prov: 'upstream', gitDiff: '0 修改 (未编译)', collector: null, cfg: 'FS_DAX/DIRECT_IO/UFFD=n', mkLine: 'fs/Makefile:22,29,31,38', defLine: '未在 defconfig 开启', note: '【Linux 原生 · 未编译灰项】CONFIG_FS_DAX 未选，故 fs/dax.c 不编译。' },
        { name: 'xfs/ & ntfs3/ & f2fs/ & erofs/ & fuse/ & reiserfs/ & ceph/ 等', short: 'xfs/ntfs3/f2fs/erofs/fuse/ceph 等(15+)', cnt: 15, obj: null, compiled: false, kind: 'uncompiled', prov: 'upstream', gitDiff: '0 修改 (未编译)', collector: null, cfg: 'XFS/NTFS3/F2FS/EROFS 等=n', mkLine: 'fs/Makefile:64,72,94-129', defLine: '未在 defconfig 开启', note: '【Linux 原生 · 未编译灰项】实板未使用的几十个其它磁盘/分布式文件系统全部跳过。' }
      ]
    },
    {
      id: 'dir_pkg_ext',
      name: 'packages/ (用户态&.ko)',
      makefile: 'packages/libdmabufheap/CMakeLists.txt & kernel_module/Makefile',
      trigger: 'output/current/.config [BR2_PACKAGE_LIBDMABUFHEAP*=y]',
      collector: 'ext_ko_so',
      defaultExpanded: true,
      desc: 'Buildroot 外部包与板载业务模块（独立 git 仓库）：AOSP/Vendor 基础上由公司二次适配，并新增多个实板测试/示例。',
      files: [
        { name: 'BufferAllocator.cpp & BufferAllocatorWrapper.cpp', short: 'BufferAllocator*.cpp', cnt: 2, obj: 'BufferAllocator.cpp.o + Wrapper.cpp.o → libdmabufheap.so/.a', shortObj: 'libdmabufheap.so/.a', compiled: true, kind: 'userspace', prov: 'modified', gitDiff: 'M (AOSP 派生 + 公司扩展 ta-logger/physaddr/subfd · 825dca6)', collector: 'ext_ko_so', cfg: 'BR2_PACKAGE_LIBDMABUFHEAP=y', mkLine: 'CMakeLists.txt:29-42', defLine: 'output/current/.config:775', note: '【AOSP派生+公司修改】打开 /dev/dma_heap/* 并发起 ALLOC/PHYS/SUBFD 的用户态统一分配库。' },
        { name: 'examples/*.c,cpp (4个) & tests/*.c,cpp (5个)', short: 'examples(4) & tests(5)', cnt: 9, obj: 'dmabuf_example* + dmabuf_heap_test*', shortObj: '9个示例/测试可执行', compiled: true, kind: 'userspace', prov: 'added', gitDiff: 'A (公司新增 physaddr/cacheable bench 等实板用例 · 825dca6)', collector: 'ext_ko_so', cfg: 'LIBDMABUFHEAP_EXAMPLES=y & TESTS=y', mkLine: 'CMakeLists.txt:61-107', defLine: 'output/current/.config:776-777', note: '【公司新增】包含 physaddr_example_c、dmabuf_heap_cacheable_memcpy_bench 等实板测试程序。' },
        { name: 'hx280enc.c (libenc24/linux_reference/kernel_module/)', short: 'hx280enc.c (libenc24)', obj: 'hx280enc.o → hwenc.ko', shortObj: 'hwenc.ko', compiled: true, kind: 'module', prov: 'modified', gitDiff: 'M (Vendor SDK + 公司板级适配 · 8e9a84c)', collector: 'ext_ko_so', cfg: 'obj-m := hwenc.o', mkLine: 'kernel_module/Makefile:33-38', defLine: 'taco_debian_desktop_defconfig:78', note: '【Vendor SDK+公司修改】编译为 hwenc.ko，insmod 后在 cdev_map[240] 创建分立柱与 /dev/hx2800。' },
        { name: 'vip_drv_vipcore_device.c (viplite-9200o/vip_drv/src/)', short: 'vip_drv_vipcore_device.c', obj: 'vip_drv_*.o → vipcore.ko', shortObj: 'vipcore.ko', compiled: true, kind: 'module', prov: 'modified', gitDiff: 'M (Vendor VSI SDK + 公司适配 · 4bb2444)', collector: 'ext_ko_so', cfg: 'BR2_PACKAGE_VIPLITE_DRV=y', mkLine: 'vip_drv/src/Makefile:26-66', defLine: 'taco_debian_desktop_defconfig:89', note: '【Vendor SDK+公司修改】VSI NPU 驱动，insmod 后注册进 cdev_map[199]。' },
        { name: 'Doxyfile (PDF API 文档生成目标)', short: 'Doxyfile (PDF 文档)', obj: null, compiled: false, kind: 'uncompiled', prov: 'upstream', gitDiff: 'AOSP 原生配置 (未构建)', collector: null, cfg: 'LIBDMABUFHEAP_DOCS=n', mkLine: 'libdmabufheap.mk:23-27', defLine: '未在 .config 开启 (-DBUILD_DOCS=OFF)', note: '【未编译灰项】Buildroot 当前跳过 Doxygen PDF 编译构建。' }
      ]
    }
  ]
};
