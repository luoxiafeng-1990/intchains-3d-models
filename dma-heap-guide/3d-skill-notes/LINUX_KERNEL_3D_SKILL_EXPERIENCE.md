# Linux 内核代码讲解 3D Skill 经验沉淀蓝图 (`code-explainer-3d`)

> 目标：建立一套**将 Linux 内核数据结构与代码执行顺序严格 1:1 映射到可交互 3D 模型**的可扩展工程规范（作为后续所有内核驱动/文件系统/内存模块 3D 模型的底座规范）。

---

## 一、从本次迭代沉淀出的 4 条硬性设计准则

1. **真实有机 3D 树（`devtmpfs` + `anon_inodefs` 分离），拒绝抽象连线盒**：
   - 根座（`super_block` / `devtmpfsd`）+ 盘根 + 渐细木质主干（`/` -> `/dev`）+ 分枝（`/dev/dma_heap/`、`/dev/dri` 等）+ 末端**`dentry` 叶片铭牌 + `inode` 果实核**。
   - **必须单列 `anon_inodefs` 独立小树**表达 `dma_buf_getfile()` 产出的匿名 `anon_inode:dmabuf`，绝不把它画进 `/dev` 树枝下。
2. **严格遵从内核真实生成与销毁时序（不能“一步齐出”）**：
   - 注册顺序（`dma-heap.c:409-457`）：**T1 `xa_alloc(&dma_heap_minors)` -> T2 `cdev_add(&heap_cdev)` 写入 `cdev_map` -> T3 `device_create()` / `devtmpfs_create_node()` 长出 `/dev` 树枝 -> T4 `list_add(&heap_list)`**；
   - 注销顺序（`dma-heap.c:332-338`）：**T1 `list_del` -> T2 `device_destroy`（先砍 `/dev` 树枝）-> T3 `cdev_del`（再从 `cdev_map` 摘格）-> T4 `xa_erase` + `kfree`**；
   - UI 必须提供**单步步进（T1→T4）与状态进度条**，让调用顺序一目了然。
3. **`cdev_map` 必须画成立体网格表格（Volumetric Grid），并按内核源码真实分类**：
   - 源自 `include/linux/fs.h:2518-2523`、`fs/char_dev.c:32-86`、`include/uapi/linux/major.h`、`Documentation/admin-guide/devices.txt` 与 `drivers/base/map.c:19-30`：
     - **静态核心设备段（`0..233`）**：`Major 1 (MEM_MAJOR)`、`Major 4/5 (TTY)`、`Major 10 (MISC_MAJOR` 二次分发 `/dev/carveout-lookup` 与 `/dev/umap`)；
     - **静态多媒体/外设段（`0..233`）**：`Major 81 (VIDEO_MAJOR / V4L2)`、`Major 226 (DRM_MAJOR / DRI)`；
     - **主动态分配段（`254 -> 234`，`CHRDEV_MAJOR_DYN_END = 234`）**：`alloc_chrdev_region` 优先段，**`dma_heap` 即落在此段**（预占 128 个 minor，各 heap 独立 `cdev_add(range=1)`）；
     - **保留槽（`255`）**：`RESERVED` 禁区；
     - **扩展动态分配段（`511 -> 384`，`CHRDEV_MAJOR_DYN_EXT`）**：主动态段满后启用，且在 `probes[major % 255]` 中演示同桶哈希链表碰撞（如 `505 % 255 = 250` 与 `dma_heap` 同桶但靠 `p->dev` 区分）。
4. **本地离线零依赖工程规范**：
   - 将 Three.js UMD（`three.min.js` + `OrbitControls.js`）放在 `./vendor/` 下通过常规 `<script>` 引入，避免 `file:///` 打开时 ES Module 触发 Chrome CORS 拦截；
   - 3D 标注使用 `Vector3.project(camera)` 投影到 DOM 悬浮层，保障中文与等宽代码字体清晰度。

---

## 二、后续扩展蓝图（基于当前 3D 底座向外延展）

后续任意 Linux 子系统（如 `DRM/PRIME`、`V4L2`、`carveout_heap` 内部 `backing/view/gen_pool`、`FastDDS` 跨进程零拷贝）只需复用本底座的三个标准图层接口即可扩展：
1. **Layer 1（左树）**：挂载对应子系统的目录枝（如 `/dev/dri/card0`、`/dev/video0`、`/dev/umap`）及 `anon_inodefs` 实例果实；
2. **Layer 2（右网格）**：在 `cdev_map` 立体网格中点亮对应的 `Major` 行和 `probe->range` 模式（共享大条 vs 单格独立）；
3. **Layer 3（内部内存/数据流层，可下钻子视图）**：点击具体节点后下钻进入 `carveout_heap_backing` / `carveout_heap_view` / `gen_pool` 物理条带或 DMA-BUF `sg_table` 3D 视图。

---

## 三、从“chrdevs 被误画进 cdev_map/probe”沉淀的人类提问模型

### 1. 用户为什么会问这个问题：他不是在问 API 用法，而是在校验“3D 层级 == 内核对象归属”

这一类问题（`alloc_chrdev_region()` 之后为什么在 `cdev_map` 中出现“占位”？`struct probe` 是谁创建的？设备号是谁填的？）表面上是在问一个内核 API，真实需求是：

> **验证 3D 模型是否把 API 调用、内核对象创建、3D 实体归属、生命周期时序做成了 1:1 映射。**

用户脑中其实有一张期望的回答表：

```text
API 调用             创建/修改的内核对象          写入的表/字段               生命周期时机    3D 中应归属的 rack/root
alloc_chrdev_region  struct char_device_struct   chrdevs[major % 255]        T0 早期         独立 chrdevs[] rack
                     dev_t 写回 dma_heap_devt
cdev_add             struct probe                cdev_map->probes[...]       T2              独立 cdev_map rack
open                 无新对象，消费 probe        kobj_lookup -> data=cdev    T3              箭头/查找过程，不是建表
device_create        dentry/inode (/dev 节点)     devtmpfs / sysfs            T3              左侧 VFS 树
```

所以当用户问“这个成员是如何生成的？是谁创建了 struct probe？？设备号是谁填的？？？”时，他真正要求的是：

1. **身份确认**：这个 3D 方块到底代表哪个 `struct`？是 `struct probe`、`struct cdev`，还是 `struct char_device_struct`？
2. **创建者确认**：这个对象由哪个函数 `kmalloc/kzalloc` 创建？
3. **写入目标确认**：它挂进哪张表？是 `chrdevs[]`、`cdev_map->probes[]`，还是 VFS/XArray？
4. **字段写入确认**：分配出来的 `dev_t` 如何回写？谁填 `dma_heap_devt`？谁填 `cdev` 指针？
5. **时序确认**：它是在 `alloc_chrdev_region()` 时存在，还是 `cdev_add()` 之后才存在？
6. **层级确认**：3D 父子关系是否等于内核包含关系？引用是否被误画成包含？

换句话说：**用户是在用提问来审计模型的可信度**。如果发现一个错误包含关系，他会立刻失去对整个图的信任，因为 3D 层级会直接重塑 mental model。

### 2. 本次错误的人类困惑来源：两个“表/桶/指针”被视觉混同

错误的 3D 把 `chrdevs[250]` 的占号方框画进了蓝色 `cdev_map->probes[255]` 机架内部，并用一条贯穿的白色连线穿过多行。人类看到后自然会推导：

```text
cdev_map 里有一个 chrdevs[250] 成员
chrdevs[250] 是一种 struct probe 占位
alloc_chrdev_region() 会创建 struct probe
```

这三个推论全部错误，但它们是从错误的 3D **结构**中直接读出来的。因此必须承认：这不是标注不清，而是**结构性误导**。

正确事实必须固定为：

```text
alloc_chrdev_region(&dma_heap_devt, 0, NUM_HEAP_MINORS, DEVNAME)
  -> __register_chrdev_region(major=0, baseminor=0, minorct=NUM_HEAP_MINORS, name="dma_heap", dev=&dma_heap_devt)
  -> find_dynamic_major() 选择一个空闲 major
  -> 把 dev_t (MKDEV(major, 0)) 写回 *dev = dma_heap_devt
  -> kzalloc(struct char_device_struct)
  -> 插入 chrdevs[major % 255]
  -> cdev = NULL（T0）
  -> 不创建 struct probe，不写 cdev_map，不创建 /dev 节点
```

```text
cdev_add(&heap->heap_cdev, heap->heap_devt, 1)
  -> kobj_map(cdev_map, dev, range=1, owner, get=exact_match, lock=exact_lock, data=&heap->heap_cdev)
  -> kmalloc struct probe { dev, range, get, lock, data }
  -> 插入 cdev_map->probes[MAJOR(dev) % 255]
  -> open() 时 kobj_lookup() 消费该 probe，取出 data 指向的 cdev/kobj
```

唯一连接是：

```text
char_device_struct.cdev  --指针引用-->  heap->heap_cdev / cdev_map 中的 cdev
T0: NULL
T2: &heap->heap_cdev
```

这是**引用**，不是包含。

### 3. 从需求角度沉淀的 3D 建模原则

#### 原则 A：不同 owner / 不同表 / 不同生命周期的结构，必须独立 rack/root

即便两个结构在源码里只差一个指针，或者逻辑上相邻，也不能为了排版方便放到同一个父节点下。

```text
chrdevs[]              独立橙色 rack/root
cdev_map->probes[]     独立蓝色 rack/root
XArray minors          独立绿色/青色 rack/root
VFS /dev tree          独立左侧树
sysfs class tree       独立树/层
```

父子层级表达的是**包含/所有权/归属**，不是“有关联”。

#### 原则 B：引用关系用箭头/细线，包含关系才用父子结构

如果目标是表达：

```text
char_device_struct.cdev = &heap->heap_cdev
probe.data = &heap->heap_cdev
```

应该画成跨 rack 的箭头，且：

- 起点：源对象；
- 终点：被引用对象；
- 颜色/虚实：NULL / 有效、T0 / T2；
- 不能把箭头两端塞进同一个父 Group 来表达“有关系”。

#### 原则 C：tooltip 必须回答“谁创建、写哪张表、填什么字段、何时创建/销毁”

不要只写“这里是 chrdevs[250]”。人类真正会继续追问：

- 谁创建了这个节点？
- 节点类型是什么？
- 哪个字段被填了？
- 何时可见、何时销毁？
- 它是不是另一种 struct？

推荐 tooltip 四件套：

```text
身份：struct char_device_struct
写入者：alloc_chrdev_region() -> __register_chrdev_region()
写入位置：chrdevs[major % 255]
字段：dev_t 回写 *dev；cdev = NULL at T0
反事实：不是 struct probe；不写 cdev_map；不建 /dev 节点
```

#### 原则 D：空桶也要画出来，因为它解释“时序差异”

`alloc_chrdev_region()` 后，`cdev_map->probes[250]` 应该有一个明确的**空桶**：

```text
probes[250] 空桶 (0 个 struct probe)
```

而不是把 `chrdevs[250]` 塞进去冒充占位。空桶能回答人类最关键的问题：

```text
为什么已经有主号了，open 时还找不到 cdev？
因为 cdev_add() 还没执行，probes[] 里还没有 probe。
```

#### 原则 E：3D 错误包含关系比文字错误更严重

文字写错还能用上下文纠正；3D 父子关系会被大脑当作“物理事实”直接接受。视觉模型一旦把两张表混在一起，会让人推导出一整套错误因果链。因此：

- 层级的正确性优先于美观；
- 排版拥挤时可以缩小 rack、增加标签折叠，但不能改变父节点；
- 引用线不能穿堂过室，避免把无关行串成一条“ inheritance-like ”的通道。

### 4. 具体案例：修复后的标准 3D 表达

修复后必须固定为：

```text
Tab 4 顶层 roots:
  VFS root
  chrdevsRoot        <- alloc_chrdev_region 写入，橙色，独立
  cdevMapRoot        <- cdev_add 写入，蓝色，独立
  XArray root
  struct explorer root
```

T0 状态：

```text
chrdevsRoot:
  chrdevs[250] 占号条 -> struct char_device_struct
                       -> major=250(示例)，minorct=128
                       -> dev_t 回写 dma_heap_devt
                       -> cdev=NULL
                       -> 不是 struct probe

cdevMapRoot:
  probes[250] 空桶    -> 0 个 struct probe
                       -> 等 cdev_add()/kobj_map() 填入
```

T2 状态：

```text
chrdevsRoot:
  chrdevs[250] 占号条仍在
  char_device_struct.cdev -> &heap->heap_cdev（细箭头，跨 rack）

cdevMapRoot:
  probes[250] 现在有 4 根 cdev/probe 柱
  probe.data -> &heap->heap_cdev
```

### 5. 以后遇到类似提问的处理流程

当用户问“这个 3D 方块是什么？谁创建的？设备号谁填的？”时：

1. **先检查 3D 父节点**：它实际挂在哪个 `THREE.Group` 下？不要只看 tooltip。
2. **再检查对象身份**：mesh 对应的 `struct` 类型是什么？
3. **再检查写入者**：哪个内核函数创建/插入它？
4. **再检查字段**：它记录了哪些字段？`dev_t` / `cdev` / `fops` 等。
5. **再检查时序**：T0 / T1 / T2 / T3 哪个步骤可见？
6. **最后检查引用**：是否有跨 rack 箭头？箭头是否被误画成包含？

输出答案时，必须按“对象身份 → 创建者 → 写入位置 → 字段 → 时序 → 3D 层级”的顺序解释，而不是只解释 API 调用链。

---

## 四、Skill 更新要点（给后续 AI 的硬约束）

1. **先承认错误再修复**：如果用户指出 3D 层级错误，先明确承认“这是结构性误导”，不要辩解说 tooltip 已经写了。
2. **修正 3D 结构，而不是只改文字**：必须改 `THREE.Group` 的父子关系、`visible` 时序、独立 rack/root。
3. **两张表必须独立**：`chrdevs[]` 与 `cdev_map->probes[]` 即使相邻，也不能共享父 Group 表达“关联”。
4. **空桶是合法且必要的 3D 对象**：表达“表存在但还没对象插入”，避免用另一张表的节点冒充。
5. **工具验证必须落到代码行**：修复后用 `grep`/`diff` 验证：
   - 没有 `t4TableRoot.add(m250ReserveBox)`；
   - `t4ChrdevsRoot` 是 `t4Scene` 的兄弟 root；
   - `m250ReserveBox` 被 `t4ChrdevsRoot.add(...)`；
   - `t4Probes250Empty` 被 `t4TableRoot.add(...)`；
   - `setT4StructMode()` 中 `t4ChrdevsRoot.visible = !enabled;`。

### 6. 2026-12-08 追加教训：公共 prefab / 视觉坐标 / 版本标识

本次用户反馈“为什么我看还是一样的 3D 模型图”，暴露出一个新的失败模式：**主页面已经改了，但公共组件和旧缓存仍会把旧模型呈现在用户眼前**。这不是用户的错觉，也不是 tooltip 能解释的问题。

#### 6.1 先判断“用户看到的图”到底属于哪个页面/组件

用户截图里的旧标签是：

```text
chrdevs[250]占号
(0柱·尚无fops)
```

全局搜索证明，这个可见标签并不在已经修过的 `dma_heap_3d.html` Tab4，而在公共 prefab：

```text
prefab_builders_kit.js:553
buildMatureCdevMapRack3D()
  cd.mode === 'reserve'
```

调用这个 prefab 的页面包括：

```text
dma_heap_xarray_3d.html
carveout_lifecycle_3d.html
tab7_workbench_3d.js
```

所以当用户说“图还是一样”时，第一步不是争辩，而是：

```bash
grep -rn --include='*.html' --include='*.js' "旧标签文本" .
```

判断旧图是不是另一个页面、另一个 Tab、或者公共 prefab 生成的。

**人类提问背后的真实需求**：用户要的不是“某个文件里改过代码”的证明，而是“我当前看到的这张图在语义上是否正确”。如果视觉上还是错的，改了别的文件对用户没有意义。

#### 6.2 3D 修正必须同时检查 parent-child 和 world/local coordinates

第一版修正虽然把 `chrdevsGroup` / `t4ChrdevsRoot` 挂成了独立 root，但子 mesh 还沿用旧局部坐标，视觉上仍然和蓝色 `cdev_map` 机架重叠。

因此验收必须同时满足：

```text
1. parent-child 正确：独立对象挂在独立 root 下；
2. world coordinates 分离：root.position / mesh.position 要让两张表在屏幕上真的分开；
3. label 文本正确：不能再出现“占号/0柱/尚无fops”这种让人误以为 chrdevs[] 是 cdev_map 成员的标签；
4. 时间状态正确：T0 时 probes[250] 是空桶，0 个 struct probe。
```

#### 6.3 公共 prefab 是“污染放大器”

一个 prefab 的旧标签会同时污染多个页面：

```text
prefab_builders_kit.js 的一处旧标签
  -> dma_heap_xarray_3d.html
  -> carveout_lifecycle_3d.html
  -> tab7_workbench_3d.js
  -> 任何复用 buildMatureCdevMapRack3D() 的视图
```

因此修 3D 模型必须做“全局语义搜索”：

```bash
grep -rn --include='*.html' --include='*.js' \
  "0柱·尚无fops\|0柱·尚无 fops\|chrdevs\[250\]占号" .
```

目标不是把文字改成“不是 probe”就完事，而是让 `reserve` 模式在 cdev_map 机架里只表达：

```text
probes[250] 空桶
(0 个 struct probe)
```

`char_device_struct` 必须由调用方在独立 `chrdevsGroup` 里创建，禁止塞进 `cdev_map` rack。

#### 6.4 可见版本标识 + cache-busting 是必要验收手段

当页面结构复杂、浏览器强缓存、iframe/Tab 复用时，用户很难判断自己看到的是不是新版本。必须为模型加可见版本号：

```text
MODEL REV 2026-12-08-chrdevs-independent-v3
```

并给入口链接加 cache-busting：

```text
./dma_heap_3d.html?v=20261208-chrdevs-independent-v3
```

否则用户刷新后看到旧图，会合理怀疑“根本没改”。

#### 6.5 沉淀给后续 AI 的硬规则

1. 用户问“修改体现在哪里/为什么图还是一样”时，必须先承认“用户看到的旧图是真实存在的”，不要急着解释缓存。
2. 先定位**当前可见图的生成代码**，再谈修改；当前可见图不一定来自用户最初指定的文件。
3. 3D parent-child = 包含/拥有；arrow = 指针/引用。两张独立表的对象不能共享父 Group。
4. 只改 tooltip 不够；可见 label、mesh 父节点、坐标都要改。
5. 公共 prefab 修复后，要全局 grep 旧文本，确认没有残留的可见 label。
6. 加 visible badge + URL cache-busting，让用户能自行确认加载的是新版模型。
7. 最终答复要给出**具体文件路径 + 行号 + 最终截图路径**，而不是泛泛说“已经修了”。

---

## 7. 用户说“检查所有 3D 模型”时的真实需求模型（2026-12-08）

### 7.1 不要把它理解成一次字符串 grep

用户说“把这个 HTML 页面上的所有 3D 模型都遍历一下，检查是否有这个错误、是否有遗漏没修复的”，
表层是“全量检查”，深层需求是：

1. **确认每一个当前可见的 3D 图**是否还会让人产生“`alloc_chrdev_region()` 创建了 `struct probe` / 写进了 `cdev_map`”的错觉；
2. **确认模型的父子关系（parent-child）和空间布局**是否符合内核真实数据结构：
   - `chrdevs[]` 与 `cdev_map->probes[]` 必须是两张独立的表；
   - 独立表必须放在独立 root / 独立 rack，不能共用父 Group；
   - `parent-child` 表达“包含/拥有”，`arrow/line` 表达“指针/引用”；
3. **确认可见文字、可见标签、tooltip**三层都一致，而不是只改了鼠标悬停说明；
4. **确认用户刷新后看到的就是新版本**，而不是缓存旧图。

### 7.2 用户为什么会反复追问“修改体现在哪里 / 为什么图还是一样”

这不是用户在纠结“某个源码文件有没有被改”，而是用户在验证：

> “我现在眼睛看到的这张 3D 图，到底是不是已经被修正过的那张？”

因此回答必须先承认“用户看到的旧图是真实存在的、确实误导”，再给出：

- 具体文件 + 行号；
- 具体 root / Group / mesh 的父子关系；
- 可见 badge + URL cache-busting 版本；
- 最终截图路径。

不能只说“tooltip 已经解释了”。

### 7.3 正确审计流程

当再遇到“所有模型都检查”类请求，按此顺序做，不要跳步：

1. **先过滤真 3D 上下文**：
   ```bash
   grep -RIn --include='*.html' --include='*.js' \
     "THREE.Scene\|WebGLRenderer\|OrbitControls" . \
     | grep -v '\.bak' | grep -v 'before-' | grep -v vendor
   ```
   只审计有 `THREE.Scene / WebGLRenderer / OrbitControls` 的 active 页面或脚本。
2. **列出公共 prefab 的所有调用点**：公共 prefab 一处改错，会污染所有引用它的页面。
3. **再做 broad grep**：搜旧文案、错误隐喻、错误版本标识。
4. **忽略备份**：`.bak*`、`before-*`、`vendor/*` 不是当前活动代码，不算审计范围。
5. **产出审计矩阵**：文件 / Scene / 3D root / `chrdevs` 表达 / `cdev_map` 表达 / 是否混画 / 证据行号 / 结论。
6. **产出最终截图**：至少覆盖主 3D 页的关键 Tab，截图必须是本轮新生成的。

### 7.4 本轮沉淀的硬规则

- `alloc_chrdev_region()` 只能画进 `chrdevs[]` 表：`struct char_device_struct { next, major, baseminor, minorct, name, cdev }`，T0 时 `cdev=NULL`。
- `struct probe` 只能由 `cdev_add() -> kobj_map()` 创建并插入 `cdev_map->probes[MAJOR(dev) % 255]`。
- T0 的 `probes[]` 桶必须画成“空桶（0 个 struct probe）”，不能画成占位柱子。
- `chrdevs[]` 与 `cdev_map->probes[]` 空间上分离、父 Group 分离。
- 可见 badge + cache-busting URL 是验收的一部分，不是装饰。

---

## 8. 本轮（2026-12-08）追加：用户问“图3/图4是什么”时的认知需求与验证纪律

### 8.1 用户问“图3是什么？图4又是什么？”不是在问图片编号，而是在补齐六个身份断层

当用户对着旧截图追问“从上到下第一张是 kobj map，里面主要就是一个 probe 结构体数组，第二张是 probe 数组，第三张是什么，第四张又是什么”时，他真实缺的不是一句图片说明，而是：

1. **对象身份**：画面里的 rack / bar / label 是 `struct probe`、`struct char_device_struct`、`struct cdev`，还是 `struct file`？
2. **创建者**：它是 `alloc_chrdev_region()`、`cdev_add()`、`open()` 还是 `device_create()` 创建的？
3. **所属表**：它属于 `chrdevs[255]`、`cdev_map->probes[255]`、VFS/devtmpfs，还是 XArray？
4. **生命周期**：它在 T0/T1/T2/T3 的哪一刻出现、哪一刻消失？
5. **层级语义**：3D parent/child 到底是内核包含关系，还是仅仅是渲染分组？
6. **因果链**：为什么一个 API 调用之后，画面里的某个位置“长出占位”？

因此修正图时不能只改 tooltip 文案，必须让**空间结构本身**回答这些问题：
- `chrdevs[]` 与 `cdev_map->probes[]` 必须是两个独立机架，中间有可见黑缝 + 分栏线 + 不同高度；
- `probes[255]` 的标签必须写“255 个链表头指针，不是 255 个 struct probe”；
- `alloc_chrdev_region()` 的占号条必须画在 `chrdevs[]` 机架中，且写着 `cdev=NULL`；
- `struct probe` 只能出现在 `cdev_add()` 之后的 `cdev_map` 机架里。

### 8.2 本轮布局教训：只改 dy 必重叠，必须横向错开 + 考虑 CSS transform

- tab4 的 `① char_device_struct` 标签在 `t4-box-left` (`translate(-100%,-100%)`) 下，往左横向移 `dx=-34, dy=+34` 才能从 timeline 标签堆里挪出来且不被压；
- tab4 的 `① chrdevs[255] 主号占号表(独立)` 标签在 `dx=-22, dy=-20` 时不再压 timeline；
- 只改 dy 会在 timeline 标签列与 chrdevs 机架之间来回撞；只改 dx 也可能撞隔壁 VFS 行标签；必须做矩形证据；
- 历史 tab1 的标签密度已饱和：把 tab1 `t4-cell` 从 66px 收窄到 54px 后重叠从 31 降到 22，但 T0 标签仍与 `&dma_heap_fops` / `共用 fops` 压叠；进一步改 fMesh 几何或 header initDy 反而把重叠推高到 23/26，说明**tab1 单靠位移已无解**，需要重新设计布局，不要继续靠微调硬凑。

### 8.3 验证纪律：声称“完成”不等于用户看到“完成”

- 每轮修改都要同时更新：
  1. 页面可见 badge（`MODEL REV ...`）；
  2. `index.html` 中 iframe `?v=...` 的 cache-busting 参数；
  3. 审计脚本里期望的 badge 版本号。
  任一处漏掉，用户看到旧缓存，就会合理地认为“根本没改”。
- 验收证据必须是**本轮新生成的截图 + DOM 矩形重叠检测 + badge 断言**，不能只靠 tooltip 文案 grep。
- 最终回答时必须老实区分：
  - 已修并验证的视图（tab4：0 重叠）；
  - 语义正确但标签仍重叠的视图（tab1：22 处历史重叠，含 chrdevs/T0 与 fops 标签）；
  - 未做视觉验证的视图（审计矩阵中标记为“仅 grep”的页面）。
