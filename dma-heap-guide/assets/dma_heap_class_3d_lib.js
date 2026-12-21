/* ============================================================================
 * class_3d_template_lib.js
 * 通用 3D C++ 类模板库引擎 v3
 *
 * 严格对齐设计规范：
 *   1. Exterior 外部类角色：清晰图标（Video [▶] 电影框 / Image 风景相框 / Rtsp 电磁信号塔 / BufferPool 环形池）
 *   2. Interior 内部空间（无多余静态 AVPacket/Worker 箱体干扰）：
 *      - open() 指针：纯粹 3D 指针箭头造型 + 地址标签（关闭=nullptr 回缩熄灭，打开=指针延伸钉入 Linux 连续内存首地址 0x7F0A_8000）；
 *      - Linux 连续内存：低矮（0.56 高）、超长（11.2 宽）的平铺物理内存带，标明首地址与分帧刻度；
 *      - seek() 跳转指针：悬停于内存带上方的锐利 3D 金色指针，执行 seek 时绘制抛物线跳跃轨迹并真实飞跃降落到指定帧槽位；
 *      - 右端媒体表达：Video 模式堆叠展示多张真实 3D 画面帧（堆叠图片效果 + Frame 编号动态跟随当前帧），Image 模式展示单张图片。
 *   3. 每个内置或用户导入接口方法均支持用户自定义 Multi-Step 动作序列 (`actionScript`)。
 * ============================================================================ */
(function (global) {
  'use strict';

  const PLUGIN_COLORS = [0x38bdf8, 0x34d399, 0xa78bfa, 0xfbbf24, 0xf472b6];

  const ACTION_PRIMITIVES = [
    { op: 'shoot_pointer',   label: '指针伸长绑定 heap / file->private_data / dma_buf',  duration: 0.65 },
    { op: 'map_memory',      label: '点亮连续 DMA 内存 / kdata / 表槽位', duration: 0.55 },
    { op: 'retract_pointer', label: '指针缩回归零 / 引用释放',            duration: 0.55 },
    { op: 'unmap_memory',    label: '解除映射 / 删除设备节点与槽位',          duration: 0.45 },
    { op: 'jump_seek',       label: '指针沿抛物线跳到指定 buffer / minor 槽',       duration: 0.85 },
    { op: 'step_read',       label: '字段写入 / 参数拷贝 / ops 回调 / fd 回写',  duration: 0.70 },
    { op: 'pool_release',    label: 'dma_buf_put 归还 / release 拆除', duration: 0.70 },
    { op: 'flush_ring',      label: 'kref 归零 / 状态清空复位',         duration: 0.65 },
    { op: 'guard_reject',    label: '前置守卫 / 错误分支红灯阻断',             duration: 0.60 }
  ];

  const BUILTIN_INTERFACES = [
    {
      id: 'IDmaHeapLifecycle', name: 'IDmaHeapLifecycle', colorHex: '#38bdf8', colorInt: 0x38bdf8,
      plugged: true,
      description: 'struct dma_heap 生命周期：注册 / 查找 / 引用 / 释放（对应 dma-heap.c 静态与导出函数）',
      methods: [
        {
          id: 'dma_heap_init', name: 'dma_heap_init', ret: 'int', params: 'void',
          qualifier: 'static int __init',
          summary: '注册主设备号范围、创建设备类并绑定 devnode 生成器',
          actionScript: [
            { op: 'map_memory',    note: 'STEP 1: alloc_chrdev_region(&dma_heap_devt, 0, 128, "dma_heap") → chrdevs 主号占位' },
            { op: 'shoot_pointer', note: 'STEP 2: class_create("dma_heap") → dma_heap_class 出现' },
            { op: 'step_read',     note: 'STEP 3: dma_heap_class->devnode = dma_heap_devnode → devtmpfs 路径生成器接入' }
          ],
          cppSnippet: 'ret = alloc_chrdev_region(&dma_heap_devt, 0, NUM_HEAP_MINORS, DEVNAME);\nif (ret < 0) return ret;\ndma_heap_class = class_create(DEVNAME);\nif (IS_ERR(dma_heap_class)) { unregister_chrdev_region(dma_heap_devt, NUM_HEAP_MINORS); return PTR_ERR(dma_heap_class); }\ndma_heap_class->devnode = dma_heap_devnode;\nreturn 0;'
        },
        {
          id: 'dma_heap_add', name: 'dma_heap_add', ret: 'struct dma_heap *', params: 'const struct dma_heap_export_info *exp_info',
          qualifier: 'EXPORT_SYMBOL_NS_GPL',
          summary: 'kzalloc → kref_init → xa_alloc → cdev_add → device_create → list_add；失败按 err3→err0 回滚',
          actionScript: [
            { op: 'map_memory',    note: 'STEP 1: 校验 name / ops / ops->allocate；kzalloc(struct dma_heap) + kref_init(refcount=1)' },
            { op: 'shoot_pointer', note: 'STEP 2: 写 name/ops/priv；xa_alloc 分配 minor 槽位并写入 heap 指针' },
            { op: 'step_read',     note: 'STEP 3: heap_devt=MKDEV(major,minor)；cdev_init+cdev_add；device_create 生成 /dev/dma_heap/<name>；list_add 挂入 heap_list' }
          ],
          cppSnippet: 'heap = kzalloc(sizeof(*heap), GFP_KERNEL);\nkref_init(&heap->refcount);\nret = xa_alloc(&dma_heap_minors, &minor, heap, XA_LIMIT(0,127), GFP_KERNEL);\nheap->heap_devt = MKDEV(MAJOR(dma_heap_devt), minor);\ncdev_init(&heap->heap_cdev, &dma_heap_fops);\ncdev_add(&heap->heap_cdev, heap->heap_devt, 1);\nheap->heap_dev = device_create(dma_heap_class, NULL, heap->heap_devt, NULL, heap->name);\nlist_add(&heap->list, &heap_list);'
        },
        {
          id: 'dma_heap_find', name: 'dma_heap_find', ret: 'struct dma_heap *', params: 'const char *name',
          argSpec: { key: 'name', label: 'name', type: 'text', defaultVal: 'system' },
          qualifier: 'EXPORT_SYMBOL_GPL',
          summary: '加锁遍历 heap_list，strcmp 命中后 kref_get 并带回 heap；未命中返回 NULL',
          actionScript: [
            { op: 'map_memory',    note: 'STEP 1: mutex_lock(heap_list_lock)，点亮 heap_list 链表' },
            { op: 'shoot_pointer', note: 'STEP 2: list_for_each_entry + strcmp 命中 name；kref_get(refcount++)' }
          ],
          cppSnippet: 'mutex_lock(&heap_list_lock);\nlist_for_each_entry(h, &heap_list, list) {\n  if (!strcmp(h->name, name)) { kref_get(&h->refcount); mutex_unlock(&heap_list_lock); return h; }\n}\nmutex_unlock(&heap_list_lock); return NULL;'
        },
        {
          id: 'dma_heap_put', name: 'dma_heap_put', ret: 'void', params: 'struct dma_heap *h',
          qualifier: 'EXPORT_SYMBOL_GPL',
          summary: '加锁下 kref_put 递减引用；归零时回调 dma_heap_release',
          actionScript: [
            { op: 'shoot_pointer', note: 'STEP 1: mutex_lock(heap_list_lock)，定位 heap 的 refcount 槽' },
            { op: 'retract_pointer', note: 'STEP 2: kref_put 递减 refcount；归零触发 dma_heap_release 回调' }
          ],
          cppSnippet: 'mutex_lock(&heap_list_lock);\nkref_put(&h->refcount, dma_heap_release);\nmutex_unlock(&heap_list_lock);'
        },
        {
          id: 'dma_heap_release', name: 'dma_heap_release', ret: 'static void', params: 'struct kref *ref',
          qualifier: 'static · kref 回调',
          summary: 'container_of 反推 heap；严格按 list_del → device_destroy → cdev_del → xa_erase → kfree 拆除',
          actionScript: [
            { op: 'retract_pointer', note: 'STEP 1: list_del(&heap->list) 从 heap_list 断开' },
            { op: 'unmap_memory',    note: 'STEP 2: device_destroy 删除 /dev/dma_heap/<name>；cdev_del 摘除 cdev_map probe' },
            { op: 'flush_ring',      note: 'STEP 3: xa_erase 清空 minor 槽；kfree(heap) 释放结构体' }
          ],
          cppSnippet: 'struct dma_heap *heap = container_of(ref, struct dma_heap, refcount);\nlist_del(&heap->list);\ndevice_destroy(dma_heap_class, heap->heap_devt);\ncdev_del(&heap->heap_cdev);\n xa_erase(&dma_heap_minors, MINOR(heap->heap_devt));\nkfree(heap);'
        }
      ]
    },
    {
      id: 'IDmaHeapFops', name: 'IDmaHeapFops（file_operations 契约）', colorHex: '#34d399', colorInt: 0x34d399,
      plugged: true,
      description: '字符设备入口：open / ioctl / ioctl_allocate（dma_heap_fops.open / unlocked_ioctl）',
      methods: [
        {
          id: 'dma_heap_open', name: 'dma_heap_open', ret: 'int', params: 'struct inode *inode, struct file *file',
          qualifier: 'static · fops.open',
          summary: 'iminor → xa_load 查 heap（不新增对象）→ file->private_data = heap → nonseekable_open',
          actionScript: [
            { op: 'map_memory',    note: 'STEP 1: iminor(inode) 取 minor；xa_load(&dma_heap_minors, minor) 查找 heap 槽位' },
            { op: 'shoot_pointer', note: 'STEP 2: 命中 heap；file->private_data = heap；nonseekable_open 设置不可 seek' }
          ],
          cppSnippet: 'heap = xa_load(&dma_heap_minors, iminor(inode));\nif (!heap) { pr_err("dma_heap: minor %d unknown.\\n", iminor(inode)); return -ENODEV; }\nfile->private_data = heap;\nnonseekable_open(inode, file);\nreturn 0;'
        },
        {
          id: 'dma_heap_ioctl', name: 'dma_heap_ioctl', ret: 'long', params: 'struct file *file, unsigned int ucmd, unsigned long arg',
          qualifier: 'static · fops.unlocked_ioctl',
          summary: '命令解码与 nospec 校验；栈/堆 kdata 选择；copy_from_user → 分发 → copy_to_user → kfree',
          actionScript: [
            { op: 'map_memory',    note: 'STEP 1: nr=_IOC_NR；array_index_nospec；kcmd=dma_heap_ioctl_cmds[nr]' },
            { op: 'step_read',     note: 'STEP 2: 计算 in/out/drv/ksize；ksize>128 → kmalloc(ksize)，否则用 stack_kdata[128]' },
            { op: 'step_read',     note: 'STEP 3: copy_from_user → 补齐结构差异 → switch(kcmd) 分发 DMA_HEAP_IOCTL_ALLOC' }
          ],
          cppSnippet: 'nr = _IOC_NR(ucmd);\nnr = array_index_nospec(nr, ARRAY_SIZE(dma_heap_ioctl_cmds));\nkcmd = dma_heap_ioctl_cmds[nr];\nksize = max(max(in_size, out_size), drv_size);\nif (ksize > sizeof(stack_kdata)) kdata = kmalloc(ksize, GFP_KERNEL);\ncopy_from_user(kdata, (void __user *)arg, in_size);\ncase DMA_HEAP_IOCTL_ALLOC: ret = dma_heap_ioctl_allocate(file, kdata);\ncopy_to_user((void __user *)arg, kdata, out_size);\nif (kdata != stack_kdata) kfree(kdata);'
        },
        {
          id: 'dma_heap_ioctl_allocate', name: 'dma_heap_ioctl_allocate', ret: 'long', params: 'struct file *file, void *data',
          qualifier: 'static · ioctl 分发目标',
          summary: '校验 fd/flags → 调 buffer_alloc_internal → 回写 heap_allocation->fd',
          actionScript: [
            { op: 'step_read',     note: 'STEP 1: heap=file->private_data；校验 fd==0、fd_flags、heap_flags' },
            { op: 'step_read',     note: 'STEP 2: fd=dma_heap_buffer_alloc_internal(...)；成功回写 heap_allocation->fd' }
          ],
          cppSnippet: 'struct dma_heap_allocation_data *heap_allocation = data;\nstruct dma_heap *heap = file->private_data;\nif (heap_allocation->fd) return -EINVAL;\nif (heap_allocation->fd_flags & ~DMA_HEAP_VALID_FD_FLAGS) return -EINVAL;\nfd = dma_heap_buffer_alloc_internal(heap, heap_allocation->len, heap_allocation->fd_flags, heap_allocation->heap_flags);\nif (fd < 0) return fd;\nheap_allocation->fd = fd;'
        }
      ]
    },
    {
      id: 'IDmaHeapAlloc', name: 'IDmaHeapAlloc（分配路径）', colorHex: '#a78bfa', colorInt: 0xa78bfa,
      plugged: true,
      description: 'dma_buf 分配与释放：buffer_alloc / buffer_alloc_internal / bufferfd_alloc / buffer_free',
      methods: [
        {
          id: 'dma_heap_buffer_alloc', name: 'dma_heap_buffer_alloc', ret: 'struct dma_buf *', params: 'heap, len, fd_flags, heap_flags',
          qualifier: 'EXPORT_SYMBOL_GPL',
          summary: 'flags 校验 + PAGE_ALIGN + 通过 ops->allocate 回调具体 heap 实现',
          actionScript: [
            { op: 'map_memory',    note: 'STEP 1: 校验 fd_flags / heap_flags 非法位' },
            { op: 'shoot_pointer', note: 'STEP 2: len = PAGE_ALIGN(len)，页对齐长度条' },
            { op: 'step_read',     note: 'STEP 3: heap->ops->allocate() 回调 exporter，返回 dma_buf 或 ERR_PTR' }
          ],
          cppSnippet: 'if (fd_flags & ~DMA_HEAP_VALID_FD_FLAGS) return ERR_PTR(-EINVAL);\nif (heap_flags & ~DMA_HEAP_VALID_HEAP_FLAGS) return ERR_PTR(-EINVAL);\nlen = PAGE_ALIGN(len);\nif (!len) return ERR_PTR(-EINVAL);\nreturn heap->ops->allocate(heap, len, fd_flags, heap_flags);'
        },
        {
          id: 'dma_heap_buffer_alloc_internal', name: 'dma_heap_buffer_alloc_internal', ret: 'int', params: 'heap, len, fd_flags, heap_flags',
          qualifier: 'static',
          summary: 'ioctl 内部路径：页对齐 → ops->allocate → dma_buf_fd；失败 dma_buf_put 回滚',
          actionScript: [
            { op: 'map_memory',    note: 'STEP 1: PAGE_ALIGN(len)；0 长度返回 -EINVAL' },
            { op: 'shoot_pointer', note: 'STEP 2: heap->ops->allocate 生成 dma_buf 实体' },
            { op: 'step_read',     note: 'STEP 3: dma_buf_fd 转 fd；fd<0 时 dma_buf_put 回滚' }
          ],
          cppSnippet: 'len = PAGE_ALIGN(len); if (!len) return -EINVAL;\ndmabuf = heap->ops->allocate(heap, len, fd_flags, heap_flags);\nif (IS_ERR(dmabuf)) return PTR_ERR(dmabuf);\nfd = dma_buf_fd(dmabuf, fd_flags);\nif (fd < 0) dma_buf_put(dmabuf);\nreturn fd;'
        },
        {
          id: 'dma_heap_bufferfd_alloc', name: 'dma_heap_bufferfd_alloc', ret: 'int', params: 'heap, len, fd_flags, heap_flags',
          qualifier: 'EXPORT_SYMBOL_GPL',
          summary: '公开入口：buffer_alloc → dma_buf_fd → 失败 dma_buf_put → 返回 fd',
          actionScript: [
            { op: 'map_memory',    note: 'STEP 1: dma_heap_buffer_alloc 生成 dma_buf；IS_ERR 转负 errno' },
            { op: 'shoot_pointer', note: 'STEP 2: dma_buf_fd(dmabuf, fd_flags) 绑定 fd' },
            { op: 'step_read',     note: 'STEP 3: fd<0 → dma_buf_put 回滚；成功返回 fd' }
          ],
          cppSnippet: 'dmabuf = dma_heap_buffer_alloc(heap, len, fd_flags, heap_flags);\nif (IS_ERR(dmabuf)) return PTR_ERR(dmabuf);\nfd = dma_buf_fd(dmabuf, fd_flags);\nif (fd < 0) { dma_buf_put(dmabuf); }\nreturn fd;'
        },
        {
          id: 'dma_heap_buffer_free', name: 'dma_heap_buffer_free', ret: 'void', params: 'struct dma_buf *dmabuf',
          qualifier: 'EXPORT_SYMBOL_GPL',
          summary: 'wrapper：只做 dma_buf_put，实际释放由 dma-buf 子系统负责',
          actionScript: [
            { op: 'retract_pointer', note: 'STEP 1: 定位 dma_buf 实体；dma_buf_put 引用计数递减' },
            { op: 'unmap_memory',    note: 'STEP 2: refcount 归零时由 dma-buf 子系统释放' }
          ],
          cppSnippet: 'void dma_heap_buffer_free(struct dma_buf *dmabuf)\n{\n  dma_buf_put(dmabuf);\n}'
        }
      ]
    },
    {
      id: 'IDmaHeapAccessors', name: 'IDmaHeapAccessors（访问器 / 回调）', colorHex: '#fbbf24', colorInt: 0xfbbf24,
      plugged: true,
      description: '只读字段与回调：total_size / get_drvdata / get_dev / get_name / devnode',
      methods: [
        {
          id: 'dma_heap_total_size', name: 'dma_heap_total_size', ret: 'u64', params: 'struct dma_heap *heap',
          qualifier: 'EXPORT_SYMBOL_GPL',
          summary: '通过 ops->total_size 回调查询容量；未实现返回 0',
          actionScript: [
            { op: 'shoot_pointer', note: 'STEP 1: 检查 heap->ops->total_size 插槽是否连接' },
            { op: 'step_read',     note: 'STEP 2: 已连接则回调 exporter 返回容量，否则返回 0' }
          ],
          cppSnippet: 'if (heap->ops->total_size) return heap->ops->total_size(heap);\nreturn 0;'
        },
        {
          id: 'dma_heap_get_drvdata', name: 'dma_heap_get_drvdata', ret: 'void *', params: 'struct dma_heap *heap',
          qualifier: 'EXPORT_SYMBOL_NS_GPL',
          summary: '返回 heap->priv；纯读，不创建、不改 refcount',
          actionScript: [
            { op: 'shoot_pointer', note: 'STEP 1: 高亮 heap->priv 指针槽' },
            { op: 'step_read',     note: 'STEP 2: 指针箭头返回调用者' }
          ],
          cppSnippet: 'void *dma_heap_get_drvdata(struct dma_heap *heap) { return heap->priv; }'
        },
        {
          id: 'dma_heap_get_dev', name: 'dma_heap_get_dev', ret: 'struct device *', params: 'struct dma_heap *heap',
          qualifier: 'EXPORT_SYMBOL_GPL',
          summary: '返回 heap->heap_dev；引用而非包含',
          actionScript: [
            { op: 'shoot_pointer', note: 'STEP 1: 高亮 heap->heap_dev 指针槽' },
            { op: 'step_read',     note: 'STEP 2: 箭头从 heap 指向 device 实体' }
          ],
          cppSnippet: 'struct device *dma_heap_get_dev(struct dma_heap *heap) { return heap->heap_dev; }'
        },
        {
          id: 'dma_heap_get_name', name: 'dma_heap_get_name', ret: 'const char *', params: 'struct dma_heap *heap',
          qualifier: 'EXPORT_SYMBOL_NS_GPL',
          summary: '返回 heap->name；字符串指针，不复制',
          actionScript: [
            { op: 'shoot_pointer', note: 'STEP 1: 高亮 heap->name 字符串指针' },
            { op: 'step_read',     note: 'STEP 2: 返回 const char *name' }
          ],
          cppSnippet: 'const char *dma_heap_get_name(struct dma_heap *heap) { return heap->name; }'
        },
        {
          id: 'dma_heap_devnode', name: 'dma_heap_devnode', ret: 'char *', params: 'const struct device *dev, umode_t *mode',
          qualifier: 'static · class.devnode 回调',
          summary: 'kasprintf("dma_heap/%s") 生成 /dev/dma_heap/<name> 路径',
          actionScript: [
            { op: 'jump_seek', note: 'STEP 1: devtmpfs 回调 class->devnode；读取 dev_name(dev)', targetMode: 'zero' },
            { op: 'step_read', note: 'STEP 2: kasprintf("dma_heap/%s") → VFS 树长出 /dev/dma_heap/<name>' }
          ],
          cppSnippet: 'static char *dma_heap_devnode(const struct device *dev, umode_t *mode)\n{\n  return kasprintf(GFP_KERNEL, "dma_heap/%s", dev_name(dev));\n}'
        }
      ]
    }
  ];

  const SAMPLE_CUSTOM_HPP = `// 用户自定义可导入 C++ 接口示例：
class IMemoryMaintenance {
public:
    virtual ~IMemoryMaintenance() = default;

    /// @script(flush_ring | jump_seek)
    virtual bool rewindToHead() = 0;

    /// @script(map_memory | shoot_pointer | jump_seek)
    virtual bool reopenAndJump() = 0;

    /// @script(guard_reject | retract_pointer | unmap_memory)
    virtual void abortMapping() = 0;
};`;

  function classifyPathCpp(pathStr, fallbackKind) {
    const p = String(pathStr || '').toLowerCase();
    if (p.startsWith('rtsp://') || p.startsWith('rtsps://')) return 'Rtsp';
    if (/\.(png|jpg|jpeg|bmp|webp)$/.test(p)) return 'Image';
    if (p.startsWith('pool://') || p.includes('bufferpool')) return 'BufferPool';
    if (/\.(mp4|h264|h265|mkv|avi|yuv)$/.test(p)) return 'Video';
    return fallbackKind || 'Video';
  }

  function defaultScriptForName(methodName) {
    const n = String(methodName || '').toLowerCase();
    if (n.includes('open') || n.includes('connect') || n.includes('reopen')) {
      return [{ op: 'map_memory', note: `${methodName}: 映射内存` }, { op: 'shoot_pointer', note: `${methodName}: 指针锁定首地址` }];
    }
    if (n.includes('close') || n.includes('abort') || n.includes('stop')) {
      return [{ op: 'retract_pointer', note: `${methodName}: 指针归零 nullptr` }, { op: 'unmap_memory', note: `${methodName}: 解除映射` }];
    }
    if (n.includes('seek') || n.includes('skip') || n.includes('jump')) {
      return [{ op: 'jump_seek', note: `${methodName}: 指针抛物线跳转目标帧`, targetMode: 'arg' }];
    }
    if (n.includes('flush') || n.includes('rewind') || n.includes('reset')) {
      return [{ op: 'flush_ring', note: `${methodName}: 指针回零帧并复位` }];
    }
    if (n.includes('fault') || n.includes('interrupt')) {
      return [{ op: 'guard_reject', note: `${methodName}: 故障阻断` }, { op: 'retract_pointer', note: '断连指针置空' }];
    }
    return [{ op: 'step_read', note: `${methodName}: 读取脉冲` }];
  }

  function parseCppInterfaceHeader(rawText, colorIdx) {
    const text = String(rawText || '');
    const classMatch = text.match(/(?:class|struct)\s+([A-Za-z_][A-Za-z0-9_]*)/);
    const ifaceName = classMatch ? classMatch[1] : 'ICustomInterface';
    const methods = [];
    const lines = text.split('\n');
    let pendingScript = null;

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();
      const sMatch = line.match(/@script\(\s*([^)]+)\s*\)/);
      if (sMatch) {
        pendingScript = sMatch[1].split(/[|,]/).map(s => s.trim()).filter(Boolean).map(op => ({
          op, targetMode: op === 'jump_seek' ? 'zero' : undefined, note: `自定义步骤 [${op}]`
        }));
        continue;
      }
      if (!line || line.startsWith('//') || line.startsWith('/*') || line.includes('~')) continue;
      const m = line.match(/^(?:virtual\s+)?([A-Za-z0-9_:<>\*&\s]+?)\s+([A-Za-z_][A-Za-z0-9_]*)\s*\(([^)]*)\)\s*(const)?\s*(override)?\s*(?:=\s*0)?\s*;/);
      if (!m) continue;
      const ret = m[1].trim(), name = m[2].trim(), params = m[3].trim();
      const script = (pendingScript && pendingScript.length) ? pendingScript : defaultScriptForName(name);
      pendingScript = null;

      let argSpec = null;
      if (params.includes('int ') || params.includes('frame')) argSpec = { key: 'val', label: 'frame', type: 'number', defaultVal: 60 };
      else if (params.includes('char*') || params.includes('string') || params.includes('path')) argSpec = { key: 'val', label: 'path', type: 'text', defaultVal: '/data/custom.png' };

      methods.push({
        id: `${ifaceName}_${name}_${methods.length}`,
        name, ret, params, argSpec,
        qualifier: line.includes('= 0') ? '= 0' : (m[5] ? 'override' : 'method'),
        summary: `自定义步骤 (${script.length} 步): ${script.map(s => s.op).join(' → ')}`,
        actionScript: script,
        cppSnippet: `// Imported ${ifaceName}::${name}\n${script.map((s, idx) => `// Step ${idx + 1}: ${s.op} (${s.note})`).join('\n')}`
      });
    }

    const col = PLUGIN_COLORS[(colorIdx || 2) % PLUGIN_COLORS.length];
    return {
      id: ifaceName,
      name: ifaceName,
      colorInt: col,
      colorHex: '#' + col.toString(16).padStart(6, '0'),
      plugged: true,
      imported: true,
      description: `导入接口 (${methods.length} 个方法)`,
      methods
    };
  }

  function parseJsonInterfacePlugin(rawText, colorIdx) {
    const obj = JSON.parse(rawText);
    const list = Array.isArray(obj) ? obj : (obj.interfaces ? obj.interfaces : [obj]);
    return list.map((p, idx) => {
      const col = PLUGIN_COLORS[((colorIdx || 2) + idx) % PLUGIN_COLORS.length];
      return {
        id: p.id || p.name || ('ImportedPlugin_' + idx),
        name: p.name || p.id || ('ImportedPlugin_' + idx),
        colorInt: col,
        colorHex: p.colorHex || ('#' + col.toString(16).padStart(6, '0')),
        plugged: true,
        imported: true,
        description: p.description || 'JSON 导入接口包',
        methods: (p.methods || []).map((m, mi) => ({
          id: m.id || `${m.name}_${mi}`,
          name: m.name || 'customOp',
          ret: m.ret || 'bool',
          params: m.params || '',
          argSpec: m.argSpec || null,
          qualifier: m.qualifier || 'override',
          summary: m.summary || m.name,
          actionScript: Array.isArray(m.actionScript) ? m.actionScript : defaultScriptForName(m.name),
          cppSnippet: m.cppSnippet || `// JSON Action: ${m.name}`
        }))
      };
    });
  }

  function makeTextPlaque(wPx, hPx, drawFn) {
    const c = document.createElement('canvas');
    c.width = wPx;
    c.height = hPx;
    const ctx = c.getContext('2d');
    drawFn(ctx, wPx, hPx);
    const tex = new THREE.CanvasTexture(c);
    tex.anisotropy = 4;
    return { canvas: c, ctx, tex };
  }

  /** 生成可堆叠单帧照片纹理 (每张可带不同帧号与微调色调，表现真实解码出来的帧画像栈) */
  function makeStackedFrameTexture(frameNum, hueShift, labelTag, badgeColorHex, isVideoTag) {
    return makeTextPlaque(380, 260, (ctx, W, H) => {
      const palettes = [
        ['#0c4a6e', '#0284c7', '#065f46', '#fde047'],
        ['#083344', '#0e7490', '#047857', '#fbbf24'],
        ['#1e1b4b', '#2563eb', '#064e3b', '#facc15'],
        ['#172554', '#0369a1', '#14532d', '#fde047']
      ];
      const pal = palettes[hueShift % palettes.length];
      const grad = ctx.createLinearGradient(0, 0, 0, H);
      grad.addColorStop(0, pal[0]);
      grad.addColorStop(0.58, pal[1]);
      grad.addColorStop(0.59, pal[2]);
      grad.addColorStop(1, '#022c22');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);

      // Sun moving subtly across stacked frames to show frame sequence motion
      const sunX = 270 - (hueShift % 5) * 26;
      ctx.fillStyle = pal[3];
      ctx.beginPath(); ctx.arc(sunX, 66, 26, 0, Math.PI * 2); ctx.fill();

      // Mountains
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.moveTo(0, 165); ctx.lineTo(85, 92); ctx.lineTo(175, 152);
      ctx.lineTo(265, 78); ctx.lineTo(W, 165);
      ctx.closePath(); ctx.fill();

      if (isVideoTag && hueShift === 0) {
        // Subtle translucent play icon on front video frame so it reads immediately as Video Frames
        ctx.fillStyle = 'rgba(2, 6, 23, 0.45)';
        ctx.beginPath(); ctx.arc(W / 2, 102, 34, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.92)';
        ctx.beginPath();
        ctx.moveTo(W / 2 - 11, 84);
        ctx.lineTo(W / 2 + 20, 102);
        ctx.lineTo(W / 2 - 11, 120);
        ctx.closePath(); ctx.fill();
      }

      ctx.strokeStyle = badgeColorHex || '#38bdf8';
      ctx.lineWidth = 7;
      ctx.strokeRect(3, 3, W - 6, H - 6);

      ctx.fillStyle = 'rgba(2, 6, 23, 0.88)';
      ctx.fillRect(6, H - 52, W - 12, 46);
      ctx.fillStyle = badgeColorHex || '#67e8f9';
      ctx.font = 'bold 20px ui-monospace, Menlo, monospace';
      ctx.fillText(labelTag || `FRAME #${frameNum}`, 16, H - 22, W - 32);
    }).tex;
  }

  function makeVideoIconTexture(filePath, totalFrames, maxFrames, loopCount) {
    return makeTextPlaque(512, 340, (ctx, W, H) => {
      ctx.fillStyle = '#091529'; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = '#020617'; ctx.fillRect(0, 0, W, 52); ctx.fillRect(0, H - 52, W, 52);
      ctx.fillStyle = '#38bdf8';
      for (let x = 20; x < W - 20; x += 48) { ctx.fillRect(x, 12, 26, 28); ctx.fillRect(x, H - 40, 26, 28); }
      ctx.fillStyle = 'rgba(14, 165, 233, 0.25)';
      ctx.beginPath(); ctx.arc(W / 2, H / 2 - 8, 72, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.arc(W / 2, H / 2 - 8, 72, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath(); ctx.moveTo(W / 2 - 22, H / 2 - 42); ctx.lineTo(W / 2 + 40, H / 2 - 8); ctx.lineTo(W / 2 - 22, H / 2 + 26); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#67e8f9'; ctx.font = 'bold 20px ui-monospace, Menlo, monospace'; ctx.textAlign = 'center';
      ctx.fillText(`VIDEO [${totalFrames} frames | max:${maxFrames || '∞'} | loop:${loopCount}]`, W / 2, H - 62, W - 28);
      ctx.textAlign = 'left';
      ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 5; ctx.strokeRect(2, 2, W - 4, H - 4);
    });
  }

  function makePictureCanvasTexture(filePath) {
    return makeTextPlaque(512, 340, (ctx, W, H) => {
      const sky = ctx.createLinearGradient(0, 0, 0, H);
      sky.addColorStop(0, '#0c4a6e'); sky.addColorStop(0.55, '#0284c7'); sky.addColorStop(0.56, '#065f46'); sky.addColorStop(1, '#022c22');
      ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = '#fde047'; ctx.beginPath(); ctx.arc(390, 88, 36, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#0f172a'; ctx.beginPath(); ctx.moveTo(0, 210); ctx.lineTo(115, 110); ctx.lineTo(225, 200); ctx.lineTo(340, 95); ctx.lineTo(512, 210); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 8; ctx.strokeRect(4, 4, W - 8, H - 8);
      ctx.fillStyle = 'rgba(2, 6, 23, 0.88)'; ctx.fillRect(8, H - 64, W - 16, 56);
      ctx.fillStyle = '#fde047'; ctx.font = 'bold 21px ui-monospace, Menlo, monospace';
      ctx.fillText('IMAGE PHOTO FRAME [Kind::Image]', 20, H - 38);
      ctx.fillStyle = '#f8fafc'; ctx.font = '18px ui-monospace, Menlo, monospace';
      ctx.fillText((filePath || 'image.png').split('/').pop(), 20, H - 14, W - 40);
    });
  }

  function makeRtspIconTexture(filePath) {
    return makeTextPlaque(512, 340, (ctx, W, H) => {
      ctx.fillStyle = '#170d2e'; ctx.fillRect(0, 0, W, H);
      const cx = W / 2, cy = 148;
      [110, 78, 46].forEach((r, idx) => {
        ctx.strokeStyle = idx === 2 ? '#e879f9' : '#a855f7'; ctx.lineWidth = 8;
        ctx.beginPath(); ctx.arc(cx, cy, r, -Math.PI * 0.82, -Math.PI * 0.18); ctx.stroke();
        ctx.beginPath(); ctx.arc(cx, cy, r, Math.PI * 0.18, Math.PI * 0.82); ctx.stroke();
      });
      ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.arc(cx, cy, 18, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#f8fafc'; ctx.font = 'bold 28px ui-monospace, Menlo, monospace'; ctx.fillText('● LIVE RTSP STREAM', 96, 266);
      ctx.fillStyle = '#c4b5fd'; ctx.font = '19px ui-monospace, Menlo, monospace'; ctx.fillText(filePath || 'rtsp://live', 34, 308, W - 68);
      ctx.strokeStyle = '#a855f7'; ctx.lineWidth = 6; ctx.strokeRect(3, 3, W - 6, H - 6);
    });
  }

  function makePinCapTex(name, params, colorHex) {
    const label = params ? `${name}(..)` : `${name}()`;
    return makeTextPlaque(300, 110, (ctx, W, H) => {
      ctx.fillStyle = '#050d1c'; ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = colorHex; ctx.lineWidth = 6; ctx.strokeRect(3, 3, W - 6, H - 6);
      ctx.fillStyle = '#f8fafc'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      if (label.length > 13) {
        let splitAt = Math.ceil(label.length * 0.52);
        const cm = label.slice(5, label.length - 3).search(/[A-Z]/);
        if (cm >= 0) splitAt = cm + 5;
        ctx.font = 'bold 31px ui-monospace, Menlo, monospace'; ctx.fillText(label.slice(0, splitAt), W / 2, 36, W - 20);
        ctx.fillStyle = '#bae6fd'; ctx.fillText(label.slice(splitAt), W / 2, 76, W - 20);
      } else {
        let sz = 36;
        while (sz > 22) { ctx.font = `bold ${sz}px ui-monospace, Menlo, monospace`; if (ctx.measureText(label).width <= W - 24) break; sz -= 2; }
        ctx.fillText(label, W / 2, H / 2, W - 24);
      }
    }).tex;
  }

  /** 构建锐利清晰的新型 3D Pointer 指针箭头（带尾部节点球 + 圆柱杆 + 锋利圆锥针头） */
  function buildPointerArrow3D(colorHex, shaftRadius, headRadius, headLen) {
    const g = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({ color: colorHex, emissive: colorHex, emissiveIntensity: 0.72, roughness: 0.25 });
    const tailRing = new THREE.Mesh(new THREE.SphereGeometry(shaftRadius * 2.1, 14, 14), mat);
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(shaftRadius, shaftRadius, 1, 12), mat);
    const head = new THREE.Mesh(new THREE.ConeGeometry(headRadius, headLen, 14), mat);
    g.add(tailRing, shaft, head);
    g.userData.setSpan = (pFrom, pTo) => {
      tailRing.position.copy(pFrom);
      const dir = new THREE.Vector3().subVectors(pTo, pFrom);
      const len = Math.max(0.25, dir.length());
      const unit = dir.clone().normalize();
      const sLen = Math.max(0.08, len - headLen);
      shaft.scale.set(1, sLen, 1);
      shaft.position.copy(pFrom).addScaledVector(unit, sLen * 0.5);
      shaft.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), unit);
      head.position.copy(pTo).addScaledVector(unit, -headLen * 0.5);
      head.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), unit);
    };
    g.userData.mat = mat;
    return g;
  }

  function createClass3DInstance(scene, initialState, hooks) {
    const cb = hooks || {};
    const state = Object.assign({
      templateKind: 'DmaHeap',
      className: 'struct dma_heap',
      backingKind: 'Video',
      filePath: '/dev/dma_heap/system',
      totalFrames: 8,
      minor: 0,
      refcount: 1,
      maxFrames: 0,
      loopCount: 1,
      frameStrideKB: 512,
      simulateOpenFail: false,
      isOpen: false,
      eofReached: false,
      currentFrameIndex: 0,
      prevFrameIndex: 0,
      framesRead: 0,
      loopsCompleted: 0,
      inFlightPacket: false,
      packetsCommitted: 0,
      packetsCancelled: 0,
      poolFilledCount: 4,
      poolFreeCount: 4,
      poolBorrowedSlotIdx: -1,
      videoStreamIndex: -1,
      mmapBaseHex: '0x0000_0000',
      formatCtxHex: '0x0000_0000',
      cursorAddrHex: '0x0000_0000',
      activeActionName: 'IDLE',
      lastReturnText: 'ready',
      statusKind: 'idle',
      viewMode: 'exterior',
      playbackSpeed: 1.0
    }, initialState || {});

    const exteriorGroup = new THREE.Group();
    const interiorGroup = new THREE.Group();
    interiorGroup.visible = false;
    scene.add(exteriorGroup, interiorGroup);

    let extClickableMeshes = [];
    let extPinMeshes = [];
    let intPinMeshes = [];
    let reconfigurePulse = 0;

    // =========================================================================
    // [SPACE 1] 外部类角色 3D 造型
    // =========================================================================
    const extPedestal = new THREE.Mesh(
      new THREE.CylinderGeometry(3.8, 4.3, 0.7, 24),
      new THREE.MeshStandardMaterial({ color: 0x0b172a, roughness: 0.4, metalness: 0.35 })
    );
    extPedestal.position.set(0, -2.55, 0);
    extPedestal.add(new THREE.LineSegments(new THREE.EdgesGeometry(extPedestal.geometry), new THREE.LineBasicMaterial({ color: 0x38bdf8 })));
    exteriorGroup.add(extPedestal);

    const extCylinder = new THREE.Mesh(
      new THREE.CylinderGeometry(2.95, 2.95, 4.2, 24, 1, false),
      new THREE.MeshStandardMaterial({ color: 0x0c4a6e, transparent: true, opacity: 0.16, roughness: 0.15, depthWrite: false })
    );
    extCylinder.position.set(0, 0.15, 0);
    extCylinder.add(new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.CylinderGeometry(3.0, 3.0, 4.2, 16)), new THREE.LineBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.5 })));
    exteriorGroup.add(extCylinder);

    const extHopper = new THREE.Mesh(
      new THREE.CylinderGeometry(3.35, 1.55, 1.2, 20),
      new THREE.MeshStandardMaterial({ color: 0x0f2544, roughness: 0.3, metalness: 0.4 })
    );
    extHopper.position.set(0, 2.85, 0);
    extHopper.add(new THREE.LineSegments(new THREE.EdgesGeometry(extHopper.geometry), new THREE.LineBasicMaterial({ color: 0x38bdf8 })));
    exteriorGroup.add(extHopper);

    const nozzleGroup = new THREE.Group();
    nozzleGroup.position.set(3.55, -0.35, 0);
    const nozzleTube = new THREE.Mesh(
      new THREE.CylinderGeometry(0.65, 0.9, 2.3, 16),
      new THREE.MeshStandardMaterial({ color: 0x065f46, emissive: 0x047857, emissiveIntensity: 0.35 })
    );
    nozzleTube.rotation.z = -Math.PI / 2;
    const nozzleRing = new THREE.Mesh(new THREE.TorusGeometry(0.75, 0.12, 10, 24), new THREE.MeshBasicMaterial({ color: 0x34d399 }));
    nozzleRing.rotation.y = Math.PI / 2; nozzleRing.position.set(1.18, 0, 0);
    nozzleGroup.add(nozzleTube, nozzleRing);
    exteriorGroup.add(nozzleGroup);

    const capacityMeterBase = new THREE.Group();
    capacityMeterBase.position.set(-4.35, -2.0, 0.6);
    const capMeterMat = new THREE.MeshStandardMaterial({ color: 0x0ea5e9, emissive: 0x0284c7, emissiveIntensity: 0.55 });
    const capMeterBar = new THREE.Mesh(new THREE.BoxGeometry(0.55, 1, 0.55), capMeterMat);
    capacityMeterBase.add(capMeterBar);
    exteriorGroup.add(capacityMeterBase);

    const extCoreHolder = new THREE.Group();
    extCoreHolder.position.set(0, 0.25, 0.15);
    exteriorGroup.add(extCoreHolder);

    const extBadgePlaque = makeTextPlaque(860, 230, () => {});
    const extBadgeMesh = new THREE.Mesh(
      new THREE.BoxGeometry(8.6, 2.3, 0.24),
      [
        new THREE.MeshBasicMaterial({ color: 0x0f172a }), new THREE.MeshBasicMaterial({ color: 0x0f172a }),
        new THREE.MeshBasicMaterial({ color: 0x0f172a }), new THREE.MeshBasicMaterial({ color: 0x0f172a }),
        new THREE.MeshBasicMaterial({ map: extBadgePlaque.tex }), new THREE.MeshBasicMaterial({ color: 0x0f172a })
      ]
    );
    extBadgeMesh.position.set(0, -2.1, 4.75);
    extBadgeMesh.rotation.x = -0.24;
    extBadgeMesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(extBadgeMesh.geometry), new THREE.LineBasicMaterial({ color: 0x38bdf8 })));
    exteriorGroup.add(extBadgeMesh);

    const extPinCollar = new THREE.Group();
    extPinCollar.position.set(0, 3.72, 0);
    exteriorGroup.add(extPinCollar);

    const extPulseRing = new THREE.Mesh(
      new THREE.TorusGeometry(4.5, 0.16, 12, 48),
      new THREE.MeshBasicMaterial({ color: 0xfde047, transparent: true, opacity: 0 })
    );
    extPulseRing.rotation.x = Math.PI / 2; extPulseRing.position.set(0, -2.0, 0);
    exteriorGroup.add(extPulseRing);

    extClickableMeshes = [extPedestal, extCylinder, extHopper, nozzleTube, extBadgeMesh];
    let rtspWaveRings = [];

    function rebuildExteriorCore() {
      while (extCoreHolder.children.length > 0) extCoreHolder.remove(extCoreHolder.children[0]);
      rtspWaveRings = [];

      if (state.backingKind === 'Video') {
        const g = new THREE.Group();
        const vidTex = makeVideoIconTexture(state.filePath, state.totalFrames, state.maxFrames, state.loopCount).tex;
        const screen = new THREE.Mesh(
          new THREE.BoxGeometry(3.8, 2.55, 0.28),
          [
            new THREE.MeshBasicMaterial({ color: 0x0284c7 }), new THREE.MeshBasicMaterial({ color: 0x0284c7 }),
            new THREE.MeshBasicMaterial({ color: 0x0284c7 }), new THREE.MeshBasicMaterial({ color: 0x0284c7 }),
            new THREE.MeshBasicMaterial({ map: vidTex }), new THREE.MeshBasicMaterial({ map: vidTex })
          ]
        );
        g.add(screen);
        for (let i = 1; i <= 3; i++) {
          const card = new THREE.Mesh(new THREE.BoxGeometry(3.6, 2.4, 0.12), new THREE.MeshStandardMaterial({ color: 0x0369a1, emissive: 0x0c4a6e, emissiveIntensity: 0.4 }));
          card.position.set(0.18 * i, 0.14 * i, -0.34 * i);
          card.add(new THREE.LineSegments(new THREE.EdgesGeometry(card.geometry), new THREE.LineBasicMaterial({ color: 0x38bdf8 })));
          g.add(card);
        }
        extCoreHolder.add(g);
      } else if (state.backingKind === 'Image') {
        const picTex = makePictureCanvasTexture(state.filePath).tex;
        extCoreHolder.add(new THREE.Mesh(
          new THREE.BoxGeometry(3.6, 2.4, 0.26),
          [
            new THREE.MeshBasicMaterial({ color: 0xf59e0b }), new THREE.MeshBasicMaterial({ color: 0xf59e0b }),
            new THREE.MeshBasicMaterial({ color: 0xf59e0b }), new THREE.MeshBasicMaterial({ color: 0xf59e0b }),
            new THREE.MeshBasicMaterial({ map: picTex }), new THREE.MeshBasicMaterial({ map: picTex })
          ]
        ));
      } else if (state.backingKind === 'Rtsp') {
        const g = new THREE.Group();
        const rtspTex = makeRtspIconTexture(state.filePath).tex;
        const screen = new THREE.Mesh(
          new THREE.BoxGeometry(3.5, 2.35, 0.24),
          [
            new THREE.MeshBasicMaterial({ color: 0x9333ea }), new THREE.MeshBasicMaterial({ color: 0x9333ea }),
            new THREE.MeshBasicMaterial({ color: 0x9333ea }), new THREE.MeshBasicMaterial({ color: 0x9333ea }),
            new THREE.MeshBasicMaterial({ map: rtspTex }), new THREE.MeshBasicMaterial({ map: rtspTex })
          ]
        );
        screen.position.y = -0.35;
        g.add(screen);
        [0, 0.33, 0.66].forEach(phase => {
          const w = new THREE.Mesh(new THREE.TorusGeometry(1.1, 0.08, 8, 28), new THREE.MeshBasicMaterial({ color: 0xe879f9, transparent: true, opacity: 0.85 }));
          w.rotation.x = Math.PI / 2; w.position.y = 1.15; w.userData.phase = phase;
          g.add(w); rtspWaveRings.push(w);
        });
        extCoreHolder.add(g);
      } else {
        const g = new THREE.Group();
        const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.65, 0.9, 16), new THREE.MeshStandardMaterial({ color: 0x059669, emissive: 0x047857, emissiveIntensity: 0.5 }));
        g.add(hub);
        for (let i = 0; i < 6; i++) {
          const a = (i / 6) * Math.PI * 2;
          const slot = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.72, 0.62), new THREE.MeshStandardMaterial({ color: i < 4 ? 0x10b981 : 0x1e293b, emissive: i < 4 ? 0x059669 : 0x000000, emissiveIntensity: 0.45 }));
          slot.position.set(Math.cos(a) * 1.65, 0, Math.sin(a) * 1.65); slot.lookAt(0, 0, 0);
          slot.add(new THREE.LineSegments(new THREE.EdgesGeometry(slot.geometry), new THREE.LineBasicMaterial({ color: 0x6ee7b7 })));
          g.add(slot);
        }
        extCoreHolder.add(g);
      }
      extCoreHolder.children.forEach(c => extClickableMeshes.push(c));

      const hRatio = state.backingKind === 'Image' ? 0.25 : Math.max(0.25, Math.min(1, state.totalFrames / 600));
      const barH = 0.6 + hRatio * 3.4;
      capMeterBar.scale.set(1, barH, 1);
      capMeterBar.position.y = barH * 0.5;
    }

    function redrawExteriorPlaque(activeCount) {
      const ctx = extBadgePlaque.ctx;
      const W = 860, H = 230;
      ctx.fillStyle = '#061124'; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = state.isOpen ? '#10b981' : '#38bdf8'; ctx.fillRect(0, 0, W, 12);
      ctx.fillStyle = '#38bdf8'; ctx.font = 'bold 21px ui-monospace, Menlo, monospace'; ctx.textAlign = 'center';
      ctx.fillText(`struct dma_heap · ${state.backingKind} · minor:${state.minor} · refcount:${state.refcount} · methods:${activeCount}`, W / 2, 44);
      ctx.fillStyle = '#f8fafc';
      let fsz = 32;
      while (fsz > 19) { ctx.font = `bold ${fsz}px ui-monospace, Menlo, monospace`; if (ctx.measureText(state.className).width <= W - 40) break; fsz -= 2; }
      ctx.fillText(state.className, W / 2, 92);
      ctx.fillStyle = '#94a3b8'; ctx.font = '19px ui-monospace, Menlo, monospace';
      ctx.fillText(`path: ${state.filePath} | buffers: ${state.totalFrames}`, W / 2, 138, W - 32);
      ctx.fillStyle = '#fde047'; ctx.font = 'bold 20px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
      ctx.fillText('>> 双击模型钻入内部空间（方法指针 / DMA 内存带 / 堆叠 dma_buf） <<', W / 2, 190);
      extBadgePlaque.tex.needsUpdate = true;
    }

    // =========================================================================
    // [SPACE 2] 类内部空间：干净零冗余！（无 AVPacket 箱体！）
    //   左前：纯粹 3D open() 指针箭头 (*open_ptr -> 0x7F0A_8000)
    //   中前：低矮(0.56高) 超长(11.2宽) Linux 连续内存带 + 上方 Seek 跳跃指针弧线
    //   右前：堆叠图片帧效果 (Frame 0, Frame N...)
    // =========================================================================
    const intAttrGroup = new THREE.Group();
    const intFuncGroup = new THREE.Group();
    const intMemGroup = new THREE.Group();
    interiorGroup.add(intAttrGroup, intFuncGroup, intMemGroup);

    const MEM_Y = -2.25;          // 低矮内存带中心高度，紧贴地板上方！
    const MEM_H = 0.58;           // 高度降到 0.58（之前是 1.95，太高箱子化了！）
    const MEM_START_X = -5.2;     // 更长！跨度 -5.2 .. +5.4 (长度 10.6)
    const MEM_END_X = 5.4;

    const intFloor = new THREE.Mesh(
      new THREE.BoxGeometry(22.5, 0.22, 9.6),
      new THREE.MeshStandardMaterial({ color: 0x071020, roughness: 0.55 })
    );
    intFloor.position.set(0.4, -2.75, 0);
    intFloor.add(new THREE.LineSegments(new THREE.EdgesGeometry(intFloor.geometry), new THREE.LineBasicMaterial({ color: 0x1e3a5f })));
    interiorGroup.add(intFloor);

    // 1. 纯粹 3D `open()` 指针（画成真指针样式 + 顶部悬停纤细铭牌，绝不是箱子！）
    const openPtrArrow = buildPointerArrow3D(0x38bdf8, 0.13, 0.34, 0.68);
    const openPtrTagPlaque = makeTextPlaque(320, 96, () => {});
    const openPtrTag = new THREE.Mesh(
      new THREE.PlaneGeometry(2.8, 0.84),
      new THREE.MeshBasicMaterial({ map: openPtrTagPlaque.tex })
    );
    openPtrTag.position.set(-7.3, -1.25, 1.15);
    interiorGroup.add(openPtrArrow, openPtrTag);

    // 2. 上方 Seek 跳跃指针（画成锋利朝下的金色指针针头 + 帧地址悬标 + 抛物线跳跃虚线！）
    const seekPtrArrow = buildPointerArrow3D(0xfde047, 0.11, 0.32, 0.62);
    const seekPtrTagPlaque = makeTextPlaque(320, 88, () => {});
    const seekPtrTag = new THREE.Mesh(
      new THREE.PlaneGeometry(2.7, 0.74),
      new THREE.MeshBasicMaterial({ map: seekPtrTagPlaque.tex })
    );
    const seekLandingRing = new THREE.Mesh(
      new THREE.RingGeometry(0.28, 0.48, 24),
      new THREE.MeshBasicMaterial({ color: 0xfde047, side: THREE.DoubleSide, transparent: true, opacity: 0 })
    );
    seekLandingRing.rotation.x = -Math.PI / 2;
    const seekArcLineMat = new THREE.LineBasicMaterial({ color: 0xfde047, transparent: true, opacity: 0 });
    const seekArcLine = new THREE.Line(new THREE.BufferGeometry(), seekArcLineMat);
    interiorGroup.add(seekPtrArrow, seekPtrTag, seekLandingRing, seekArcLine);

    // 3. Read Packet 轻量流光球（仅在执行 step_read 时短暂从指针处飞向右侧堆叠图像！）
    const packetPulseOrb = new THREE.Mesh(
      new THREE.SphereGeometry(0.32, 16, 16),
      new THREE.MeshBasicMaterial({ color: 0x34d399 })
    );
    packetPulseOrb.visible = false;
    interiorGroup.add(packetPulseOrb);

    const impactBurst = new THREE.Mesh(
      new THREE.RingGeometry(0.25, 0.52, 24),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, side: THREE.DoubleSide, transparent: true, opacity: 0 })
    );
    impactBurst.rotation.y = Math.PI / 2;
    interiorGroup.add(impactBurst);

    const intPulseRing = new THREE.Mesh(
      new THREE.TorusGeometry(6.8, 0.14, 12, 48),
      new THREE.MeshBasicMaterial({ color: 0xfde047, transparent: true, opacity: 0 })
    );
    intPulseRing.rotation.x = Math.PI / 2; intPulseRing.position.set(0.4, -2.55, 0);
    interiorGroup.add(intPulseRing);

    const intAnim = {
      openPtrExtend: 0,      // 0 = retracted nullptr (x=-6.8), 1 = snapped into MEM_START_X (0x7F0A_8000)
      seekFromNorm: 0,
      seekToNorm: 0,
      seekCurNorm: 0,
      seekJumping: false,
      seekJumpT: 0,          // 0..1 parabolic hop
      landingAlpha: 0,
      faultFlash: 0,
      impactAlpha: 0,
      stepReadActive: false,
      stepReadT: 0,
      poolReleaseActive: false,
      poolReleaseT: 0
    };

    let activePlayback = null;

    function currentMemWidth() {
      if (state.backingKind === 'Image') return 8.2;
      const ratio = Math.min(1, Math.max(0, state.totalFrames / 600));
      return 8.6 + ratio * 2.0; // 长条状！8.6 ~ 10.6
    }

    function updateSeekArcGeometry(x0, x1) {
      const pts = [];
      const yBase = MEM_Y + MEM_H * 0.5 + 0.12;
      for (let i = 0; i <= 24; i++) {
        const t = i / 24;
        const x = x0 + (x1 - x0) * t;
        const y = yBase + Math.sin(t * Math.PI) * 1.45;
        pts.push(new THREE.Vector3(x, y, 1.05));
      }
      seekArcLine.geometry.dispose();
      seekArcLine.geometry = new THREE.BufferGeometry().setFromPoints(pts);
    }

    function redrawPointerLabels() {
      const isPool = state.backingKind === 'BufferPool';
      const isRtsp = state.backingKind === 'Rtsp';
      // Open Pointer Label (*ptr)
      const ctxO = openPtrTagPlaque.ctx;
      ctxO.fillStyle = '#061124'; ctxO.fillRect(0, 0, 320, 96);
      const oCol = intAnim.faultFlash > 0.15 ? '#ef4444' : (state.isOpen ? (isPool ? '#34d399' : '#38bdf8') : '#64748b');
      ctxO.strokeStyle = oCol; ctxO.lineWidth = 5; ctxO.strokeRect(2, 2, 316, 92);
      ctxO.fillStyle = oCol; ctxO.font = 'bold 20px ui-monospace, Menlo, monospace';
      if (isPool) {
        ctxO.fillText(state.isOpen ? 'source_pool_.lock() -> OK' : 'source_pool_ (weak_ptr)', 14, 38, 292);
        ctxO.fillStyle = state.isOpen ? '#6ee7b7' : '#f87171';
        ctxO.font = '18px ui-monospace, Menlo, monospace';
        ctxO.fillText(state.isOpen ? 'WEAK OBSERVE UPSTREAM POOL' : 'UNBOUND / CLOSED', 14, 72, 292);
      } else {
        ctxO.fillText(state.isOpen ? 'open_ptr* -> 0x7F0A_8000' : 'open_ptr* == nullptr', 14, 38, 292);
        ctxO.fillStyle = state.isOpen ? '#6ee7b7' : '#f87171';
        ctxO.font = '18px ui-monospace, Menlo, monospace';
        ctxO.fillText(state.isOpen ? (isRtsp ? 'RTSP SOCKET STREAM' : 'LINUX MMAP LOCKED') : '0x0000_0000 (UNMAPPED)', 14, 72, 292);
      }
      openPtrTagPlaque.tex.needsUpdate = true;

      // Seek Cursor Pointer Label
      const ctxS = seekPtrTagPlaque.ctx;
      ctxS.fillStyle = '#171103'; ctxS.fillRect(0, 0, 320, 88);
      ctxS.strokeStyle = '#fde047'; ctxS.lineWidth = 5; ctxS.strokeRect(2, 2, 316, 84);
      ctxS.fillStyle = '#fde047'; ctxS.font = 'bold 21px ui-monospace, Menlo, monospace';
      ctxS.fillText(`seek_ptr -> Frame #${state.currentFrameIndex}`, 14, 34, 292);
      ctxS.fillStyle = '#fef08a'; ctxS.font = '18px ui-monospace, Menlo, monospace';
      ctxS.fillText(`addr: ${state.cursorAddrHex}`, 14, 68, 292);
      seekPtrTagPlaque.tex.needsUpdate = true;
    }

    function rebuildInteriorSpace() {
      // 1. Back-Left: Member Attributes Stack
      while (intAttrGroup.children.length > 0) intAttrGroup.remove(intAttrGroup.children[0]);
      const isPool = state.backingKind === 'BufferPool';
      const memberRows = isPool
        ? [
            { k: 'className', v: 'EncodedPacketSourceFromBuffer', c: '#34d399' },
            { k: 'source_pool_', v: 'std::weak_ptr<BufferPool> (非拥有!)', c: '#a78bfa' },
            { k: 'codec_params_', v: 'const AVCodecParameters* (非拥有)', c: '#7dd3fc' },
            { k: 'is_open_', v: String(state.isOpen), c: state.isOpen ? '#34d399' : '#f87171' },
            { k: 'current_buffer_', v: state.inFlightPacket ? `0x7F0B_4000 (暂借未还)` : 'nullptr (未借或已归还)', c: state.inFlightPacket ? '#fde047' : '#94a3b8' },
            { k: 'getTotalFrames()', v: '-1 (流式队列无总帧数)', c: '#fbbf24' },
            { k: 'seek()', v: 'false (Streaming FIFO 禁Seek)', c: '#f87171' },
            { k: 'committed/cancel', v: `${state.packetsCommitted} / ${state.packetsCancelled}`, c: '#6ee7b7' }
          ]
        : [
            { k: 'name', v: 'const char * → "' + state.className + '"', c: '#38bdf8' },
            { k: 'ops', v: 'const struct dma_heap_ops * → .allocate', c: '#a78bfa' },
            { k: 'priv', v: 'void * → exporter private data', c: '#7dd3fc' },
            { k: 'heap_devt', v: 'dev_t = 250:' + state.minor + ' (0x' + (250<<20|state.minor).toString(16) + ')', c: '#fde047' },
            { k: 'list', v: 'struct list_head → heap_list', c: '#34d399' },
            { k: 'heap_cdev', v: 'struct cdev → dma_heap_fops', c: '#fbbf24' },
            { k: 'refcount', v: 'struct kref = ' + state.refcount, c: state.refcount > 0 ? '#34d399' : '#f87171' },
            { k: 'heap_dev', v: state.isOpen ? state.filePath : '0x0000_0000 (未打开)', c: state.isOpen ? '#6ee7b7' : '#94a3b8' }
          ];
      const attrPlaque = makeTextPlaque(780, 440, (ctx, W, H) => {
        ctx.fillStyle = '#06101f'; ctx.fillRect(0, 0, W, H);
        ctx.strokeStyle = isPool ? '#34d399' : '#38bdf8'; ctx.lineWidth = 6; ctx.strokeRect(3, 3, W - 6, H - 6);
        ctx.fillStyle = isPool ? '#059669' : '#0284c7'; ctx.fillRect(6, 6, W - 12, 48);
        ctx.fillStyle = '#ffffff'; ctx.font = 'bold 24px ui-monospace, Menlo, monospace';
        ctx.fillText(isPool ? '<<EncodedPacketSourceFromBuffer 属性>>' : '<<struct dma_heap 成员实时栈>>', 22, 38);
        memberRows.forEach((mr, i) => {
          const y = 92 + i * 44;
          ctx.fillStyle = '#94a3b8'; ctx.font = 'bold 21px ui-monospace, Menlo, monospace'; ctx.fillText(`- ${mr.k}:`, 22, y);
          ctx.fillStyle = mr.c; ctx.font = '21px ui-monospace, Menlo, monospace'; ctx.fillText(mr.v, 285, y, W - 305);
        });
      });
      const attrMesh = new THREE.Mesh(
        new THREE.BoxGeometry(6.8, 3.8, 0.5),
        [
          new THREE.MeshBasicMaterial({ color: 0x0f172a }), new THREE.MeshBasicMaterial({ color: 0x0f172a }),
          new THREE.MeshBasicMaterial({ color: 0x0f172a }), new THREE.MeshBasicMaterial({ color: 0x0f172a }),
          new THREE.MeshBasicMaterial({ map: attrPlaque.tex }), new THREE.MeshBasicMaterial({ color: 0x0f172a })
        ]
      );
      attrMesh.position.set(-5.0, 2.75, -3.0);
      attrMesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(attrMesh.geometry), new THREE.LineBasicMaterial({ color: isPool ? 0x34d399 : 0x38bdf8 })));
      intAttrGroup.add(attrMesh);

      // 2. Low-profile Long Linux Contiguous Memory Ribbon OR External Shared BufferPool View!
      while (intMemGroup.children.length > 0) intMemGroup.remove(intMemGroup.children[0]);
      const memW = currentMemWidth();
      const totalMB = (state.totalFrames * state.frameStrideKB / 1024).toFixed(1);

      if (state.backingKind === 'Rtsp') {
        // RTSP: Ring Packet Slots + Antenna Plaque
        for (let i = 0; i < 6; i++) {
          const slot = new THREE.Mesh(
            new THREE.BoxGeometry(1.3, 0.62, 1.3),
            new THREE.MeshStandardMaterial({ color: state.isOpen ? 0x7e22ce : 0x1e293b, emissive: state.isOpen ? 0x6b21a8 : 0x000000, emissiveIntensity: 0.5 })
          );
          slot.position.set(MEM_START_X + 0.8 + i * 1.48, MEM_Y, 1.05);
          slot.add(new THREE.LineSegments(new THREE.EdgesGeometry(slot.geometry), new THREE.LineBasicMaterial({ color: 0xe879f9 })));
          intMemGroup.add(slot);
        }
        const rtspTex = makeRtspIconTexture(state.filePath).tex;
        const antennaCard = new THREE.Mesh(
          new THREE.BoxGeometry(3.0, 2.0, 0.3),
          [
            new THREE.MeshBasicMaterial({ color: 0x9333ea }), new THREE.MeshBasicMaterial({ color: 0x9333ea }),
            new THREE.MeshBasicMaterial({ color: 0x9333ea }), new THREE.MeshBasicMaterial({ color: 0x9333ea }),
            new THREE.MeshBasicMaterial({ map: rtspTex }), new THREE.MeshBasicMaterial({ color: 0x9333ea })
          ]
        );
        antennaCard.position.set(MEM_START_X + 10.6, MEM_Y + 0.9, 1.05);
        intMemGroup.add(antennaCard);
      } else if (isPool) {
        // =========================================================================
        // 真正符合 C++ 代码架构的 BufferPool 3D 表现：
        //   1) DataSource 内部只有弱指针借用句柄 source_pool_ 与单个 current_buffer_* 暂借指针（不画成私有连续内存！）
        //   2) 外部虚线框内是独立于 DataSource 之外的「上游 BufferPool 双队列调度器」：
        //      - 上排 filled_queue（由上游 RecordWorker 调用 submitFilled 推进）
        //      - 下排 free_queue  （DataSource commit 调用 releaseFilled 归还回这里！）
        //   3) acquireEncodedPacket() -> 指针从 filled_queue 借走 1 个 Buffer* 到右侧 current_buffer_；
        //   4) commitEncodedPacket()  -> releaseFilled() 把借走的 Buffer* 沿着紫色环流抛回下排 free_queue！
        // =========================================================================
        const extBoundaryPts = [
          new THREE.Vector3(MEM_START_X - 0.3, MEM_Y - 0.35, 0.25),
          new THREE.Vector3(MEM_START_X + memW + 0.3, MEM_Y - 0.35, 0.25),
          new THREE.Vector3(MEM_START_X + memW + 0.3, MEM_Y + 2.15, 0.25),
          new THREE.Vector3(MEM_START_X - 0.3, MEM_Y + 2.15, 0.25),
          new THREE.Vector3(MEM_START_X - 0.3, MEM_Y - 0.35, 0.25)
        ];
        const boundaryGeo = new THREE.BufferGeometry().setFromPoints(extBoundaryPts);
        const boundaryLine = new THREE.Line(
          boundaryGeo,
          new THREE.LineDashedMaterial({ color: 0xa78bfa, dashSize: 0.35, gapSize: 0.18 })
        );
        boundaryLine.computeLineDistances();
        intMemGroup.add(boundaryLine);

        // 上游 BufferPool 双队列低平基板 (上轨 filled_queue | 下轨 free_queue)
        const poolDualTex = makeTextPlaque(1280, 210, (ctx, W, H) => {
          ctx.fillStyle = '#070d1f'; ctx.fillRect(0, 0, W, H);
          ctx.strokeStyle = '#a78bfa'; ctx.lineWidth = 4; ctx.strokeRect(2, 2, W - 4, H - 4);
          ctx.fillStyle = '#c4b5fd'; ctx.font = 'bold 21px ui-monospace, Menlo, monospace';
          ctx.fillText('EXTERNAL BufferPool (外部调度器 · 非本类拥有) — 仅由 std::weak_ptr<BufferPool> 观察借用', 16, 28, W - 32);

          // Upper track: filled_queue (Producer -> acquireFilled)
          ctx.fillStyle = '#34d399'; ctx.font = 'bold 18px ui-monospace, Menlo, monospace';
          ctx.fillText(`filled_queue (${state.poolFilledCount})  [Producer submitFilled -> acquireFilled 借出]`, 16, 62);
          const slotW = (W - 32) / 6;
          for (let i = 0; i < 6; i++) {
            const x = 16 + i * slotW;
            const activeFill = state.isOpen && i < state.poolFilledCount;
            ctx.fillStyle = activeFill ? '#059669' : '#111827';
            ctx.fillRect(x + 3, 70, slotW - 6, 46);
            ctx.strokeStyle = activeFill ? '#34d399' : '#334155'; ctx.lineWidth = 2; ctx.strokeRect(x + 3, 70, slotW - 6, 46);
            ctx.fillStyle = activeFill ? '#ecfdf5' : '#475569'; ctx.font = 'bold 16px ui-monospace, Menlo, monospace';
            ctx.fillText(activeFill ? `FILLED[${i}]` : '(empty)', x + 12, 99, slotW - 18);
          }

          // Lower track: free_queue (commit releaseFilled -> back to free_queue)
          ctx.fillStyle = '#38bdf8'; ctx.font = 'bold 18px ui-monospace, Menlo, monospace';
          ctx.fillText(`free_queue (${state.poolFreeCount})    [commit() releaseFilled() 归还入此队列供上游复用]`, 16, 144);
          for (let i = 0; i < 6; i++) {
            const x = 16 + i * slotW;
            const activeFree = state.isOpen && i < state.poolFreeCount;
            ctx.fillStyle = activeFree ? '#0284c7' : '#111827';
            ctx.fillRect(x + 3, 152, slotW - 6, 46);
            ctx.strokeStyle = activeFree ? '#38bdf8' : '#334155'; ctx.lineWidth = 2; ctx.strokeRect(x + 3, 152, slotW - 6, 46);
            ctx.fillStyle = activeFree ? '#f0f9ff' : '#475569'; ctx.font = 'bold 16px ui-monospace, Menlo, monospace';
            ctx.fillText(activeFree ? `FREE[${i}]` : '(empty)', x + 12, 181, slotW - 18);
          }
        }).tex;

        const poolBoard = new THREE.Mesh(
          new THREE.BoxGeometry(memW, 1.38, 1.45),
          [
            new THREE.MeshStandardMaterial({ color: 0x1e1b4b }), new THREE.MeshStandardMaterial({ color: 0x1e1b4b }),
            new THREE.MeshStandardMaterial({ color: 0x0f172a }), new THREE.MeshStandardMaterial({ color: 0x1e1b4b }),
            new THREE.MeshBasicMaterial({ map: poolDualTex }), new THREE.MeshStandardMaterial({ color: 0x1e1b4b })
          ]
        );
        poolBoard.position.set(MEM_START_X + memW * 0.5, MEM_Y + 0.35, 1.05);
        poolBoard.add(new THREE.LineSegments(new THREE.EdgesGeometry(poolBoard.geometry), new THREE.LineBasicMaterial({ color: 0xa78bfa })));
        intMemGroup.add(poolBoard);

        // 右侧仅显示当前从 Pool 暂借出的 SINGLE Buffer* 指针句柄 (current_buffer_，而非文件叠图！)
        const bufSlotTex = makeTextPlaque(420, 260, (ctx, W, H) => {
          ctx.fillStyle = state.inFlightPacket ? '#1c1502' : '#091220'; ctx.fillRect(0, 0, W, H);
          const col = state.inFlightPacket ? '#fbbf24' : '#475569';
          ctx.strokeStyle = col; ctx.lineWidth = 6; ctx.strokeRect(3, 3, W - 6, H - 6);
          ctx.fillStyle = col; ctx.font = 'bold 24px ui-monospace, Menlo, monospace';
          ctx.fillText('Buffer* current_buffer_', 20, 44);
          ctx.fillStyle = state.inFlightPacket ? '#fde047' : '#94a3b8';
          ctx.font = 'bold 22px ui-monospace, Menlo, monospace';
          ctx.fillText(state.inFlightPacket ? `借用中: pkt#${state.framesRead}` : 'nullptr (未持有任何 Buffer)', 20, 102, W - 40);
          ctx.fillStyle = '#cbd5e1'; ctx.font = '19px ui-monospace, Menlo, monospace';
          ctx.fillText(state.inFlightPacket ? '指针暂借上游槽，待 commit 调 releaseFilled()' : '不持有独立文件内存，仅按需向 Pool 借还', 20, 160, W - 40);
          ctx.fillStyle = '#6ee7b7'; ctx.font = 'bold 19px ui-monospace, Menlo, monospace';
          ctx.fillText(`已归还 commit: ${state.packetsCommitted}`, 20, 218);
        }).tex;

        const borrowedBufSlot = new THREE.Mesh(
          new THREE.BoxGeometry(3.2, 1.85, 0.24),
          [
            new THREE.MeshBasicMaterial({ color: 0x1e293b }), new THREE.MeshBasicMaterial({ color: 0x1e293b }),
            new THREE.MeshBasicMaterial({ color: 0x1e293b }), new THREE.MeshBasicMaterial({ color: 0x1e293b }),
            new THREE.MeshBasicMaterial({ map: bufSlotTex }), new THREE.MeshBasicMaterial({ color: 0x1e293b })
          ]
        );
        borrowedBufSlot.position.set(MEM_START_X + memW + 2.1, MEM_Y + 0.55, 1.05);
        borrowedBufSlot.add(new THREE.LineSegments(
          new THREE.EdgesGeometry(borrowedBufSlot.geometry),
          new THREE.LineBasicMaterial({ color: state.inFlightPacket ? 0xfbbf24 : 0x475569 })
        ));
        intMemGroup.add(borrowedBufSlot);
      } else {
        const isImg = state.backingKind === 'Image';
        const numCells = isImg ? 6 : 24;
        const activeCell = state.totalFrames > 1
          ? Math.min(numCells - 1, Math.round((state.currentFrameIndex / Math.max(1, state.totalFrames - 1)) * (numCells - 1)))
          : 0;

        // Sleek Flat Top + Front Ruler Strip (Height = 0.58m!)
        const stripFrontTex = makeTextPlaque(1280, 96, (ctx, W, H) => {
          ctx.fillStyle = state.isOpen ? '#052e2b' : '#0f172a'; ctx.fillRect(0, 0, W, H);
          ctx.strokeStyle = state.isOpen ? '#34d399' : '#475569'; ctx.lineWidth = 4; ctx.strokeRect(2, 2, W - 4, H - 4);
          ctx.fillStyle = state.isOpen ? '#6ee7b7' : '#94a3b8'; ctx.font = 'bold 20px ui-monospace, Menlo, monospace';
          ctx.fillText(`DMA-BUF CONTIGUOUS MEMORY [0x7F0A_8000 .. +${totalMB} MB]   Buffers: ${state.totalFrames}`, 16, 26);

          const cw = (W - 32) / numCells;
          for (let i = 0; i < numCells; i++) {
            const x = 16 + i * cw;
            const pastMax = state.maxFrames > 0 && state.maxFrames < state.totalFrames && (i / numCells) >= (state.maxFrames / state.totalFrames);
            const isActive = state.isOpen && i === activeCell;
            ctx.fillStyle = isActive ? '#fde047' : (!state.isOpen ? '#1e293b' : (pastMax ? '#7f1d1d' : (i % 4 === 0 ? '#0284c7' : '#059669')));
            ctx.fillRect(x + 2, 38, cw - 4, 46);
            ctx.strokeStyle = '#020617'; ctx.lineWidth = 2; ctx.strokeRect(x + 2, 38, cw - 4, 46);
            ctx.fillStyle = isActive ? '#020617' : '#e2e8f0'; ctx.font = 'bold 14px ui-monospace, Menlo, monospace';
            const fNum = Math.round((i / Math.max(1, numCells - 1)) * Math.max(0, state.totalFrames - 1));
            ctx.fillText(isImg ? `B${i}` : `F${fNum}`, x + 5, 67, cw - 8);
          }
        }).tex;

        const stripMesh = new THREE.Mesh(
          new THREE.BoxGeometry(memW, MEM_H, 1.55),
          [
            new THREE.MeshStandardMaterial({ color: 0x0b2239 }), new THREE.MeshStandardMaterial({ color: 0x0b2239 }),
            new THREE.MeshStandardMaterial({ color: state.isOpen ? 0x064e3b : 0x0f172a }), new THREE.MeshStandardMaterial({ color: 0x0b2239 }),
            new THREE.MeshBasicMaterial({ map: stripFrontTex }), new THREE.MeshStandardMaterial({ color: 0x0b2239 })
          ]
        );
        stripMesh.position.set(MEM_START_X + memW * 0.5, MEM_Y, 1.05);
        stripMesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(stripMesh.geometry), new THREE.LineBasicMaterial({ color: state.isOpen ? 0x34d399 : 0x475569 })));
        intMemGroup.add(stripMesh);

        // Max Frames Red Cutoff Blade
        if (state.maxFrames > 0 && state.maxFrames < state.totalFrames) {
          const capX = MEM_START_X + (state.maxFrames / state.totalFrames) * memW;
          const gate = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.45, 1.75), new THREE.MeshBasicMaterial({ color: 0xef4444, transparent: true, opacity: 0.85 }));
          gate.position.set(capX, MEM_Y + 0.35, 1.05);
          intMemGroup.add(gate);
        }

        // Loop Count Purple Back-Loop Pipe
        if (state.loopCount > 1) {
          const loopCurve = new THREE.CatmullRomCurve3([
            new THREE.Vector3(MEM_START_X + memW - 0.3, MEM_Y + 0.35, 1.05),
            new THREE.Vector3(MEM_START_X + memW * 0.5, MEM_Y + 1.25, 1.05),
            new THREE.Vector3(MEM_START_X + 0.3, MEM_Y + 0.35, 1.05)
          ]);
          intMemGroup.add(new THREE.Mesh(new THREE.TubeGeometry(loopCurve, 28, 0.06, 8, false), new THREE.MeshBasicMaterial({ color: 0xa78bfa })));
        }

        // 重点要求（4）：紧接在低平 Linux 内存末端的多张 3D 堆叠图片帧！(直观展示这是连续帧图像队列)
        const stackBaseX = MEM_START_X + memW + 1.7;
        const bridgeBar = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.16, 0.16), new THREE.MeshBasicMaterial({ color: isImg ? 0xfbbf24 : 0x38bdf8 }));
        bridgeBar.position.set(MEM_START_X + memW + 0.25, MEM_Y + 0.1, 1.05);
        intMemGroup.add(bridgeBar);

        const stackCount = isImg ? 1 : 5;
        for (let s = stackCount - 1; s >= 0; s--) {
          const frameIdxOffset = isImg ? 0 : (state.currentFrameIndex + s);
          const lbl = isImg
            ? `IMAGE TAIL: ${(state.filePath || 'frame.png').split('/').pop()}`
            : (s === 0 ? `ACTIVE FRAME #${frameIdxOffset} [▶]` : `FRAME #${frameIdxOffset}`);
          const colHex = isImg ? '#fbbf24' : (s === 0 ? '#38bdf8' : '#0ea5e9');
          const frameTex = makeStackedFrameTexture(frameIdxOffset, frameIdxOffset, lbl, colHex, !isImg);

          const card = new THREE.Mesh(
            new THREE.BoxGeometry(2.85, 1.9, 0.08),
            [
              new THREE.MeshBasicMaterial({ color: isImg ? 0xf59e0b : 0x0284c7 }),
              new THREE.MeshBasicMaterial({ color: isImg ? 0xf59e0b : 0x0284c7 }),
              new THREE.MeshBasicMaterial({ color: isImg ? 0xf59e0b : 0x0284c7 }),
              new THREE.MeshBasicMaterial({ color: isImg ? 0xf59e0b : 0x0284c7 }),
              new THREE.MeshBasicMaterial({ map: frameTex }),
              new THREE.MeshBasicMaterial({ map: frameTex })
            ]
          );
          // 阶梯错位叠放，一眼看清立体“堆叠图片帧”！
          card.position.set(stackBaseX + s * 0.24, MEM_Y + 0.8 + s * 0.18, 1.25 - s * 0.32);
          card.add(new THREE.LineSegments(new THREE.EdgesGeometry(card.geometry), new THREE.LineBasicMaterial({ color: isImg ? 0xfde047 : (s === 0 ? 0x7dd3fc : 0x0369a1) })));
          intMemGroup.add(card);
        }
      }

      redrawPointerLabels();
    }

    function rebuildInterfacePins(interfaces) {
      while (extPinCollar.children.length > 0) extPinCollar.remove(extPinCollar.children[0]);
      while (intFuncGroup.children.length > 0) intFuncGroup.remove(intFuncGroup.children[0]);
      extPinMeshes = [];
      intPinMeshes = [];

      const activeMethods = [];
      (interfaces || []).forEach(ifc => {
        if (!ifc.plugged) return;
        (ifc.methods || []).forEach(m => {
          if (m.enabled === false) return;
          activeMethods.push({ iface: ifc, method: m });
        });
      });

      redrawExteriorPlaque(activeMethods.length);

      // Build Exterior Labeled Hot-Plug Socket Crown (前置分层弧形插槽架，所有已插接口全部正面朝向观察者、绝不互相遮挡！)
      const perArcRow = 5;
      activeMethods.forEach((entry, i) => {
        const row = Math.floor(i / perArcRow);
        const colIdx = i % perArcRow;
        const rowCount = Math.min(perArcRow, activeMethods.length - row * perArcRow);

        // Spread smoothly across a gentle front-facing fan (-X .. +X)
        const maxAngle = Math.min(0.95, 0.24 * Math.max(1, rowCount - 1));
        const frac = rowCount > 1 ? (colIdx / (rowCount - 1)) * 2 - 1 : 0; // -1 .. +1
        const theta = frac * maxAngle;
        const radius = 5.0;
        const px = Math.sin(theta) * radius;
        const pz = Math.cos(theta) * 1.4 + (row === 0 ? 1.15 : -0.45);
        const py = row === 0 ? 0.05 : 1.05;

        // Visible Dark Base Socket Recess
        const socket = new THREE.Mesh(
          new THREE.BoxGeometry(1.62, 0.22, 0.56),
          new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.45 })
        );
        socket.position.set(px, py - 0.36, pz);
        socket.add(new THREE.LineSegments(new THREE.EdgesGeometry(socket.geometry), new THREE.LineBasicMaterial({ color: 0x334155 })));
        extPinCollar.add(socket);

        // Hot-Plug Cartridge Module seated in Socket with crisp Method Name
        const plug = new THREE.Mesh(
          new THREE.BoxGeometry(1.52, 0.72, 0.44),
          new THREE.MeshStandardMaterial({ color: 0x091426, emissive: entry.iface.colorInt, emissiveIntensity: 0.35 })
        );
        plug.position.set(px, py + 0.08, pz);
        plug.add(new THREE.LineSegments(new THREE.EdgesGeometry(plug.geometry), new THREE.LineBasicMaterial({ color: entry.iface.colorInt })));

        const capTex = makePinCapTex(entry.method.name, entry.method.params, entry.iface.colorHex);
        const capFront = new THREE.Mesh(new THREE.PlaneGeometry(1.44, 0.64), new THREE.MeshBasicMaterial({ map: capTex }));
        capFront.position.set(0, 0, 0.23);
        const capBack = new THREE.Mesh(new THREE.PlaneGeometry(1.44, 0.64), new THREE.MeshBasicMaterial({ map: capTex }));
        capBack.position.set(0, 0, -0.23);
        capBack.rotation.y = Math.PI;
        plug.add(capFront, capBack);

        plug.userData = {
          kind: 'exteriorMethodPin',
          ifaceId: entry.iface.id,
          methodId: entry.method.id,
          methodObj: entry.method,
          ifaceObj: entry.iface,
          baseY: py + 0.08,
          mat: plug.material
        };
        extPinCollar.add(plug);
        extPinMeshes.push(plug);
      });

      const cols = 5;
      activeMethods.forEach((entry, idx) => {
        const col = idx % cols, row = Math.floor(idx / cols);
        const fx = -0.25 + col * 2.08;
        const fy = 4.05 - row * 0.94;
        const fz = -2.9;
        const box = new THREE.Mesh(
          new THREE.BoxGeometry(1.94, 0.78, 0.4),
          new THREE.MeshStandardMaterial({ color: 0x091426, emissive: entry.iface.colorInt, emissiveIntensity: 0.25 })
        );
        box.position.set(fx, fy, fz);
        box.add(new THREE.LineSegments(new THREE.EdgesGeometry(box.geometry), new THREE.LineBasicMaterial({ color: entry.iface.colorInt })));

        const tex = makePinCapTex(entry.method.name, entry.method.params, entry.iface.colorHex);
        const face = new THREE.Mesh(new THREE.PlaneGeometry(1.86, 0.7), new THREE.MeshBasicMaterial({ map: tex }));
        face.position.set(0, 0, 0.21);
        box.add(face);

        box.userData = {
          kind: 'interiorMethodPin',
          ifaceId: entry.iface.id,
          methodId: entry.method.id,
          methodObj: entry.method,
          ifaceObj: entry.iface,
          baseZ: fz,
          mat: box.material
        };
        intFuncGroup.add(box);
        intPinMeshes.push(box);
      });
    }

    function applyParameters(newCfg, preserveAnim) {
      if (newCfg) {
        state.className = newCfg.className || state.className;
        state.filePath = newCfg.filePath !== undefined ? newCfg.filePath : state.filePath;
        state.backingKind = newCfg.backingKind || classifyPathCpp(state.filePath, state.backingKind);
        state.totalFrames = Math.max(1, parseInt(newCfg.totalFrames, 10) || 300);
        state.maxFrames = Math.max(0, parseInt(newCfg.maxFrames, 10) || 0);
        state.loopCount = Math.max(1, parseInt(newCfg.loopCount, 10) || 1);
        state.simulateOpenFail = !!newCfg.simulateOpenFail;
        if (state.currentFrameIndex >= state.totalFrames) state.currentFrameIndex = state.totalFrames - 1;
      }

      if (state.isOpen) {
        state.formatCtxHex = '0x7F0A_1000';
        state.mmapBaseHex = '0x7F0A_8000';
        const byteOff = state.currentFrameIndex * state.frameStrideKB * 1024;
        state.cursorAddrHex = '0x' + (0x7F0A8000 + byteOff).toString(16).toUpperCase().replace(/(.{4})(?=.)/g, '$1_');
        if (!preserveAnim) intAnim.openPtrExtend = 1;
      } else {
        state.formatCtxHex = '0x0000_0000';
        state.mmapBaseHex = '0x0000_0000';
        state.cursorAddrHex = '0x0000_0000';
        if (!preserveAnim) intAnim.openPtrExtend = 0;
      }

      const norm = state.totalFrames > 1
        ? Math.max(0, Math.min(1, state.currentFrameIndex / (state.totalFrames - 1)))
        : 0;
      intAnim.seekToNorm = norm;
      if (!preserveAnim) {
        intAnim.seekFromNorm = norm;
        intAnim.seekCurNorm = norm;
      }
      reconfigurePulse = 1.0;

      rebuildExteriorCore();
      redrawExteriorPlaque(intPinMeshes.length);
      rebuildInteriorSpace();
    }

    function executeMethod(methodObj, argValue) {
      const before = {
        isOpen: state.isOpen,
        frame: state.currentFrameIndex,
        read: state.framesRead,
        addr: state.cursorAddrHex
      };

      const rawScript = Array.isArray(methodObj.actionScript) && methodObj.actionScript.length
        ? methodObj.actionScript
        : defaultScriptForName(methodObj.name);

      const steps = [];
      let ok = true, retVal = 'true', detail = '';
      const ops = rawScript.map(s => s.op);

      if (ops.includes('reclass_path') && argValue) {
        state.filePath = String(argValue);
        state.backingKind = classifyPathCpp(state.filePath, state.backingKind);
      }

      if (ops.includes('shoot_pointer') && state.simulateOpenFail && (state.backingKind === 'Rtsp' || state.backingKind === 'Image' || state.backingKind === 'BufferPool' || !state.filePath.trim())) {
        ok = false; state.isOpen = false;
        retVal = 'false (nullptr)';
        detail = 'openInput() 失败：open_ptr 保持 nullptr (0x0000_0000)，未连接到文件首地址';
        steps.push({ op: 'guard_reject', dur: 0.7, note: detail });
      } else if (ops.includes('jump_seek') && rawScript.length === 1) {
        const s0 = rawScript[0];
        let target = 0;
        if (s0.targetMode === 'zero') target = 0;
        else if (s0.targetMode === 'end') target = Math.max(0, state.totalFrames - 1);
        else if (s0.targetMode === 'delta') target = Math.max(0, state.currentFrameIndex + (parseInt(argValue, 10) || 0));
        else target = parseInt(argValue, 10) || 0;

        if (state.backingKind === 'Rtsp' || state.backingKind === 'BufferPool') {
          ok = false; retVal = `false (${state.backingKind} non-seekable)`;
          detail = state.backingKind === 'BufferPool'
            ? 'EncodedPacketSourceFromBuffer::seek() 始终返回 false：BufferPool 为流式队列，不支持按帧跳转！'
            : 'RTSP 实时流无连续页地址，无法 Seek 跳帧';
          steps.push({ op: 'guard_reject', dur: 0.7, note: detail });
        } else if (!state.isOpen) {
          ok = false; retVal = 'false (ptr == nullptr)';
          detail = 'open_ptr == nullptr，请先执行 open() 映射内存首地址';
          steps.push({ op: 'guard_reject', dur: 0.7, note: detail });
        } else if (target < 0 || target >= state.totalFrames) {
          ok = false; retVal = `false (out of range: ${target})`;
          detail = `目标帧 ${target} 超界 [0, ${state.totalFrames - 1}]`;
          steps.push({ op: 'guard_reject', dur: 0.7, note: detail });
        } else {
          state.prevFrameIndex = state.currentFrameIndex;
          intAnim.seekFromNorm = state.totalFrames > 1 ? state.currentFrameIndex / (state.totalFrames - 1) : 0;
          state.currentFrameIndex = target;
          state.eofReached = false;
          retVal = `true (jumped -> Frame #${target})`;
          detail = `Seek 指针从 Frame #${state.prevFrameIndex} 抛物线跳跃定位至 Frame #${target}`;
          steps.push({ op: 'jump_seek', dur: 0.9, note: detail });
        }
      } else if ((ops.includes('step_read') || ops.includes('pool_release')) && rawScript.length === 1) {
        const s0 = rawScript[0];
        if (s0.op === 'pool_release' && s0.mode === 'commit') {
          if (!state.inFlightPacket && state.backingKind === 'BufferPool') {
            ok = false; retVal = 'false (Not acquired)'; detail = 'current_buffer_ == nullptr，未借出 Buffer* 无法归还 releaseFilled()';
          } else if (!state.inFlightPacket && state.backingKind !== 'BufferPool') {
            ok = true; state.packetsCommitted += 1; retVal = `true (committed=${state.packetsCommitted})`; detail = '确认消费当前文件帧';
          } else {
            state.inFlightPacket = false; state.packetsCommitted += 1;
            if (state.backingKind === 'BufferPool') {
              state.poolFreeCount = Math.min(6, state.poolFreeCount + 1);
            }
            retVal = `true (committed=${state.packetsCommitted})`;
            detail = state.backingKind === 'BufferPool'
              ? 'pool->releaseFilled(current_buffer_) 将借用的 Buffer* 归还入外部 free_queue 供上游复用'
              : '确认消费当前帧';
          }
          steps.push({ op: ok ? (state.backingKind === 'BufferPool' ? 'pool_release' : 'step_read') : 'guard_reject', dur: 0.72, note: detail });
        } else if (s0.op === 'pool_release' && s0.mode === 'cancel') {
          state.inFlightPacket = false; state.packetsCancelled += 1;
          if (state.backingKind === 'BufferPool') state.poolFilledCount = Math.min(6, state.poolFilledCount + 1);
          retVal = `void (cancelled=${state.packetsCancelled})`; detail = '重置读锁 / 取消借用';
          steps.push({ op: 'pool_release', dur: 0.55, note: detail });
        } else {
          if (!state.isOpen) {
            ok = false; retVal = 'Result::invalidMode()'; detail = 'open_ptr == nullptr，请先 open() 绑定源文件或锁定 source_pool_';
            steps.push({ op: 'guard_reject', dur: 0.65, note: detail });
          } else if (state.backingKind === 'BufferPool' && state.inFlightPacket) {
            ok = true;
            retVal = `Result::success(held current_buffer_)`;
            detail = '直接模式已持有 current_buffer_，请先 commitEncodedPacket() 调 releaseFilled() 归还！';
            steps.push({ op: 'step_read', dur: 0.55, note: detail });
          } else if (state.currentFrameIndex >= state.totalFrames || (state.maxFrames > 0 && state.framesRead >= state.maxFrames)) {
            state.eofReached = true; ok = false; retVal = 'Result::eof()'; detail = '抵达流尾或 max_frames_ 上限';
            steps.push({ op: 'guard_reject', dur: 0.7, note: detail });
          } else {
            state.prevFrameIndex = state.currentFrameIndex;
            intAnim.seekFromNorm = state.totalFrames > 1 ? state.currentFrameIndex / (state.totalFrames - 1) : 0;
            state.framesRead += 1;
            state.inFlightPacket = (state.backingKind === 'BufferPool');
            if (state.backingKind === 'BufferPool') {
              state.poolFilledCount = Math.max(1, state.poolFilledCount - 1);
              if (state.poolFreeCount > 1 && state.poolFilledCount < 3) state.poolFilledCount = 4; // simulate upstream producer refill
            }
            state.currentFrameIndex = Math.min(state.totalFrames - 1, state.currentFrameIndex + 1);
            retVal = state.backingKind === 'BufferPool'
              ? `Result::success(borrowed pkt#${state.framesRead})`
              : `Result::success(Frame #${state.prevFrameIndex})`;
            detail = state.backingKind === 'BufferPool'
              ? `source_pool_.lock()->acquireFilled() 从外部 filled_queue 借走 #${state.framesRead} 至 current_buffer_（不归 DataSource 所有！）`
              : `从 Seek 指针读取 Frame #${state.prevFrameIndex} 图像帧推入右端堆叠并步进到 #${state.currentFrameIndex}`;
            steps.push({ op: 'step_read', dur: 0.75, note: detail });
          }
        }
      } else {
        rawScript.forEach((stepCfg, idx) => {
          const op = stepCfg.op;
          if (op === 'map_memory') {
            state.isOpen = true; state.eofReached = false;
            steps.push({ op, dur: 0.55, note: stepCfg.note || `Step ${idx + 1}: map_memory` });
          } else if (op === 'shoot_pointer') {
            state.isOpen = true; state.currentFrameIndex = 0;
            steps.push({ op, dur: 0.7, note: stepCfg.note || `Step ${idx + 1}: shoot_pointer -> 0x7F0A_8000` });
          } else if (op === 'retract_pointer') {
            steps.push({ op, dur: 0.6, note: stepCfg.note || `Step ${idx + 1}: retract_pointer -> nullptr` });
          } else if (op === 'unmap_memory') {
            state.isOpen = false; state.currentFrameIndex = 0;
            steps.push({ op, dur: 0.45, note: stepCfg.note || `Step ${idx + 1}: unmap_memory` });
          } else if (op === 'jump_seek') {
            state.prevFrameIndex = state.currentFrameIndex;
            intAnim.seekFromNorm = state.totalFrames > 1 ? state.currentFrameIndex / (state.totalFrames - 1) : 0;
            if (stepCfg.targetMode === 'zero') state.currentFrameIndex = 0;
            else if (stepCfg.targetMode === 'end') state.currentFrameIndex = Math.max(0, state.totalFrames - 1);
            else state.currentFrameIndex = Math.min(state.totalFrames - 1, Math.max(0, parseInt(argValue, 10) || 0));
            steps.push({ op, dur: 0.75, note: stepCfg.note || `Step ${idx + 1}: jump_seek` });
          } else if (op === 'flush_ring') {
            state.prevFrameIndex = state.currentFrameIndex;
            intAnim.seekFromNorm = state.totalFrames > 1 ? state.currentFrameIndex / (state.totalFrames - 1) : 0;
            state.currentFrameIndex = 0; state.eofReached = false;
            steps.push({ op, dur: 0.65, note: stepCfg.note || `Step ${idx + 1}: flush_ring` });
          } else if (op === 'guard_reject') {
            ok = false; steps.push({ op, dur: 0.65, note: stepCfg.note || `Step ${idx + 1}: guard_reject` });
          } else {
            steps.push({ op, dur: 0.55, note: stepCfg.note || op });
          }
        });
        retVal = ok ? `${methodObj.ret === 'void' ? 'void' : 'true'} (${steps.length} steps)` : 'false';
        detail = steps.map(s => s.note).join(' -> ');
      }

      activePlayback = { methodId: methodObj.id, methodName: methodObj.name, steps, idx: 0, elapsed: 0 };
      state.activeActionName = `${methodObj.name}(${argValue !== undefined && argValue !== '' ? argValue : ''})`;
      state.lastReturnText = retVal;
      state.statusKind = ok ? 'ok' : 'err';
      applyParameters(null, true);

      return {
        ok,
        methodName: state.activeActionName,
        retVal,
        detail,
        steps,
        cppSnippet: methodObj.cppSnippet,
        before,
        after: { isOpen: state.isOpen, frame: state.currentFrameIndex, read: state.framesRead, addr: state.cursorAddrHex }
      };
    }

    function applyPlaybackStepVisual(step, tNorm) {
      if (!step) return;
      const op = step.op;
      if (op === 'shoot_pointer') {
        intAnim.openPtrExtend = tNorm;
        if (tNorm > 0.85) intAnim.impactAlpha = 1.0 - (tNorm - 0.85) * 6;
      } else if (op === 'retract_pointer') {
        intAnim.openPtrExtend = 1.0 - tNorm;
      } else if (op === 'unmap_memory') {
        intAnim.openPtrExtend = 0;
      } else if (op === 'jump_seek') {
        intAnim.seekJumping = true;
        intAnim.seekJumpT = tNorm;
        intAnim.seekCurNorm = intAnim.seekFromNorm + (intAnim.seekToNorm - intAnim.seekFromNorm) * tNorm;
        if (tNorm > 0.82) intAnim.landingAlpha = 1.0 - (tNorm - 0.82) * 5;
      } else if (op === 'step_read') {
        intAnim.stepReadActive = true;
        intAnim.stepReadT = tNorm;
        intAnim.seekCurNorm = intAnim.seekToNorm;
      } else if (op === 'pool_release') {
        intAnim.poolReleaseActive = true;
        intAnim.poolReleaseT = tNorm;
      } else if (op === 'flush_ring') {
        intAnim.seekJumping = true;
        intAnim.seekJumpT = tNorm;
        intAnim.seekCurNorm = intAnim.seekFromNorm * (1 - tNorm);
      } else if (op === 'guard_reject') {
        intAnim.faultFlash = Math.sin(tNorm * Math.PI);
      }
    }

    function setViewMode(mode) {
      state.viewMode = mode === 'interior' ? 'interior' : 'exterior';
      exteriorGroup.visible = state.viewMode === 'exterior';
      interiorGroup.visible = state.viewMode === 'interior';
    }

    function update(dt) {
      const rawDt = Math.min(0.05, dt || 0.016);
      const cdt = rawDt * (state.playbackSpeed || 1.0);
      const lerp = 1 - Math.exp(-8.5 * rawDt);

      if (exteriorGroup.visible) {
        if (state.backingKind === 'Rtsp') {
          rtspWaveRings.forEach(w => {
            const p = ((performance.now() * 0.0007 + w.userData.phase) % 1);
            const s = 0.65 + p * 0.95; w.scale.set(s, s, 1); w.material.opacity = (1 - p) * 0.9;
          });
        } else if (extCoreHolder.children[0]) {
          extCoreHolder.children[0].rotation.y += (state.isOpen ? 1.15 : 0.25) * rawDt;
        }
        // Keep exterior hot-plug crown upright and legible instead of spinning away
        extPinCollar.rotation.y = Math.sin(performance.now() * 0.0004) * 0.06;
        extPinMeshes.forEach(pm => {
          const activeThis = activePlayback && activePlayback.methodId === pm.userData.methodId;
          pm.position.y += ((activeThis ? pm.userData.baseY + 0.35 : pm.userData.baseY) - pm.position.y) * lerp;
        });
        if (reconfigurePulse > 0) {
          reconfigurePulse = Math.max(0, reconfigurePulse - rawDt * 1.4);
          extPulseRing.material.opacity = reconfigurePulse * 0.95;
          const s = 1 + (1 - reconfigurePulse) * 0.45; extPulseRing.scale.set(s, s, s);
        } else {
          extPulseRing.material.opacity = 0;
        }
      }

      if (activePlayback) {
        const curStep = activePlayback.steps[activePlayback.idx];
        if (curStep) {
          if (activePlayback.elapsed === 0 && typeof cb.onPlaybackStep === 'function') {
            cb.onPlaybackStep(curStep, activePlayback.idx + 1, activePlayback.steps.length, activePlayback.methodName);
          }
          activePlayback.elapsed += cdt;
          const tNorm = Math.min(1, activePlayback.elapsed / Math.max(0.15, curStep.dur || 0.6));
          applyPlaybackStepVisual(curStep, tNorm);
          if (tNorm >= 1) {
            activePlayback.idx += 1;
            activePlayback.elapsed = 0;
            intAnim.seekJumping = false;
            intAnim.stepReadActive = false;
            intAnim.poolReleaseActive = false;
            if (activePlayback.idx >= activePlayback.steps.length) {
              intAnim.openPtrExtend = state.isOpen ? 1 : 0;
              intAnim.seekCurNorm = intAnim.seekToNorm;
              intAnim.faultFlash = 0;
              intAnim.impactAlpha = 0;
              intAnim.landingAlpha = 0;
              activePlayback = null;
              redrawPointerLabels();
              if (typeof cb.onPlaybackDone === 'function') cb.onPlaybackDone();
            }
          }
        } else {
          activePlayback = null;
        }
      }

      intPinMeshes.forEach(pm => {
        const activeThis = activePlayback && activePlayback.methodId === pm.userData.methodId;
        const targetZ = activeThis ? pm.userData.baseZ + 0.42 : pm.userData.baseZ;
        pm.position.z += (targetZ - pm.position.z) * lerp;
        pm.userData.mat.emissiveIntensity = activeThis ? 0.85 : 0.25;
      });

      if (interiorGroup.visible) {
        const memW = currentMemWidth();

        // 1. 纯粹 3D open() 指针箭头动画（关闭时在左侧短缩灰暗指 nullptr；打开时伸长直插 MEM_START_X！）
        const tailPos = new THREE.Vector3(-8.4, MEM_Y + 0.05, 1.05);
        const closedTip = new THREE.Vector3(-6.7, MEM_Y + 0.05, 1.05);
        const openTip = new THREE.Vector3(MEM_START_X - 0.12, MEM_Y + 0.05, 1.05);
        const curOpenTip = new THREE.Vector3().lerpVectors(closedTip, openTip, intAnim.openPtrExtend);
        openPtrArrow.userData.setSpan(tailPos, curOpenTip);
        openPtrArrow.userData.mat.color.setHex(intAnim.faultFlash > 0.15 ? 0xef4444 : (intAnim.openPtrExtend > 0.2 ? 0x38bdf8 : 0x64748b));
        openPtrArrow.userData.mat.emissive.setHex(intAnim.faultFlash > 0.15 ? 0xdc2626 : (intAnim.openPtrExtend > 0.2 ? 0x0284c7 : 0x0f172a));
        openPtrTag.position.set(-7.15, MEM_Y + 0.95, 1.05);

        if (intAnim.impactAlpha > 0.02) {
          impactBurst.visible = true; impactBurst.position.set(MEM_START_X - 0.05, MEM_Y + 0.05, 1.05);
          const bs = 1.0 + (1 - intAnim.impactAlpha) * 1.6; impactBurst.scale.set(bs, bs, 1);
          impactBurst.material.opacity = intAnim.impactAlpha;
        } else {
          impactBurst.visible = false;
        }

        // 2. Seek 跳跃指针（沿平铺内存上沿抛物线弧形跳落！BufferPool 和 Rtsp 不支持 Seek）
        const showSeek = state.isOpen && state.backingKind !== 'Rtsp' && state.backingKind !== 'BufferPool' && intAnim.openPtrExtend > 0.4;
        seekPtrArrow.visible = showSeek;
        seekPtrTag.visible = showSeek;

        if (showSeek) {
          const pad = 0.35;
          const usableW = Math.max(0.5, memW - pad * 2);
          const fromX = MEM_START_X + pad + intAnim.seekFromNorm * usableW;
          const toX = MEM_START_X + pad + intAnim.seekToNorm * usableW;
          const curX = MEM_START_X + pad + intAnim.seekCurNorm * usableW;

          const hopY = intAnim.seekJumping ? Math.sin(intAnim.seekJumpT * Math.PI) * 1.45 : 0;
          const tipY = MEM_Y + MEM_H * 0.5 + 0.08 + hopY;
          const tailY = tipY + 1.35;
          seekPtrArrow.userData.setSpan(new THREE.Vector3(curX, tailY, 1.05), new THREE.Vector3(curX, tipY, 1.05));
          seekPtrTag.position.set(curX, tailY + 0.55, 1.05);

          if (intAnim.seekJumping && Math.abs(toX - fromX) > 0.2) {
            updateSeekArcGeometry(fromX, toX);
            seekArcLineMat.opacity = 0.85;
          } else {
            seekArcLineMat.opacity = 0;
          }

          if (intAnim.landingAlpha > 0.02) {
            seekLandingRing.visible = true;
            seekLandingRing.position.set(toX, MEM_Y + MEM_H * 0.5 + 0.05, 1.05);
            const ls = 1.0 + (1 - intAnim.landingAlpha) * 1.8;
            seekLandingRing.scale.set(ls, ls, 1);
            seekLandingRing.material.opacity = intAnim.landingAlpha;
          } else {
            seekLandingRing.visible = false;
          }
        } else {
          seekArcLineMat.opacity = 0;
          seekLandingRing.visible = false;
        }

        // 3. step_read 流光球 (acquireFilled -> current_buffer_) 与 pool_release 归还光球 (current_buffer_ -> free_queue!)
        if (intAnim.stepReadActive) {
          packetPulseOrb.visible = true;
          packetPulseOrb.material.color.setHex(0xfde047);
          const usableW = Math.max(0.5, memW - 0.7);
          const curX = state.backingKind === 'BufferPool'
            ? (MEM_START_X + memW * 0.45)
            : (MEM_START_X + 0.35 + intAnim.seekCurNorm * usableW);
          const p0 = new THREE.Vector3(curX, MEM_Y + (state.backingKind === 'BufferPool' ? 0.55 : 0.3), 1.2);
          const p1 = new THREE.Vector3(MEM_START_X + memW + 2.0, MEM_Y + 0.7, 1.2);
          packetPulseOrb.position.lerpVectors(p0, p1, intAnim.stepReadT);
          packetPulseOrb.position.y += Math.sin(intAnim.stepReadT * Math.PI) * 1.15;
        } else if (intAnim.poolReleaseActive) {
          packetPulseOrb.visible = true;
          packetPulseOrb.material.color.setHex(0x38bdf8);
          const p0 = new THREE.Vector3(MEM_START_X + memW + 2.0, MEM_Y + 0.55, 1.2);
          const p1 = new THREE.Vector3(MEM_START_X + memW * 0.4, MEM_Y - 0.1, 1.2);
          packetPulseOrb.position.lerpVectors(p0, p1, intAnim.poolReleaseT);
          packetPulseOrb.position.y -= Math.sin(intAnim.poolReleaseT * Math.PI) * 0.95; // 沿下弧线归还入下排 free_queue!
        } else {
          packetPulseOrb.visible = false;
        }

        if (reconfigurePulse > 0) {
          reconfigurePulse = Math.max(0, reconfigurePulse - rawDt * 1.4);
          intPulseRing.material.opacity = reconfigurePulse * 0.9;
          const s = 1 + (1 - reconfigurePulse) * 0.25; intPulseRing.scale.set(s, s, s);
        } else {
          intPulseRing.material.opacity = 0;
        }
        if (intAnim.faultFlash > 0 && !activePlayback) {
          intAnim.faultFlash = Math.max(0, intAnim.faultFlash - rawDt * 1.4);
        }
      }
    }

    applyParameters(null);

    return {
      state, ACTION_PRIMITIVES, exteriorGroup, interiorGroup,
      getExteriorClickables: () => extClickableMeshes,
      getExteriorPinMeshes: () => extPinMeshes,
      getInteriorPinMeshes: () => intPinMeshes,
      isPlaying: () => !!activePlayback,
      rebuildInterfacePins, applyParameters, executeMethod, setViewMode, update
    };
  }

  global.Class3DTemplateLib = {
    ACTION_PRIMITIVES, BUILTIN_INTERFACES, SAMPLE_CUSTOM_HPP,
    classifyPathCpp, parseCppInterfaceHeader, parseJsonInterfacePlugin, createClass3DInstance
  };
})(typeof window !== 'undefined' ? window : globalThis);
