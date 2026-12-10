// AUTO-GENERATED 1:1 VERBATIM FROM unify-9200O & linux HEADERS (AUDITED CLEAN)
window.PROJECT_STRUCT_CATEGORIES = [
  {
    "id": "all",
    "label": "全部重要结构体"
  },
  {
    "id": "kernel_drv",
    "label": "内核驱动 (galcore.ko)"
  },
  {
    "id": "uapi_vfs",
    "label": "UAPI ioctl & VFS"
  },
  {
    "id": "chardev",
    "label": "cdev_map 字符设备"
  },
  {
    "id": "user_hal",
    "label": "用户 HAL (libGAL)"
  },
  {
    "id": "ovx_taop",
    "label": "OVXLIB & ta_op"
  },
  {
    "id": "prim",
    "label": "Linux 基础原语"
  }
];
window.PROJECT_STRUCT_DB = {
  "kobj_map": {
    "cat": "chardev",
    "name": "struct kobj_map (全局 cdev_map 实体)",
    "loc": "linux/drivers/base/map.c:19-30 & fs/char_dev.c:28,674",
    "role": "字符设备总线核心哈希映射表。注意：内部没有任何文件路径(Path)，只认 32 位设备号 dev_t！(galcore 通过 register_chrdev(199) 写入 probes[199])。",
    "fields": [
      {
        "type": "struct probe *",
        "name": "probes[255]",
        "key": true,
        "sub": "probe",
        "subLbl": "▸ 展开 struct probe",
        "val": "255 个桶头指针 (按 MAJOR(dev)%255 哈希分桶，probes[199] 放 galcore 与 vipcore 互斥竞争的共享长条)"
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
    "cat": "chardev",
    "name": "struct probe (cdev_map 桶内的探测/登记节点)",
    "loc": "linux/drivers/base/map.c:20-28 & fs/char_dev.c:457-492 · gc_hal_kernel_driver.c:1038",
    "role": "probes[255] 的链表节点：register_chrdev(199, \"galcore\", &driver_fops) 向 probes[199] 插入一个 dev=MKDEV(199,0)、range=256 的 struct probe 节点！",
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
        "val": "MKDEV(199, 0) = 0x0c700000 (major=199, baseminor=0)"
      },
      {
        "type": "unsigned long",
        "name": "range",
        "key": true,
        "val": "256 (register_chrdev 整段占用 199:0..255；若 type=1 则 misc_register 落在 probes[10] range=1)"
      },
      {
        "type": "struct module *",
        "name": "owner",
        "key": false,
        "val": "THIS_MODULE (galcore.ko 模块引用保护)"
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
        "val": "★ 指向 __register_chrdev() 内部分配的 struct cdev*"
      }
    ]
  },
  "cdev": {
    "cat": "chardev",
    "name": "struct cdev (字符设备对象 · __register_chrdev 内部分配)",
    "loc": "linux/include/linux/cdev.h:14-21 & fs/char_dev.c:270-330 & gc_hal_kernel_driver.c:1038",
    "role": "把 dev_t (199:0..255) 与驱动 &driver_fops 绑定在一起的核心桥梁；galcore 调用 register_chrdev(199, \"galcore\", &driver_fops) 在内核里创建此 cdev。",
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
        "subLbl": "▸ 展开 driver_fops",
        "val": "★ &driver_fops (gc_hal_kernel_driver.c:919，含 open/release/unlocked_ioctl，无 .mmap！)"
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
        "val": "MKDEV(199, 0) (count=256 共享整段)"
      },
      {
        "type": "unsigned int",
        "name": "count",
        "key": false,
        "val": "1 (此 heap_cdev 负责的次设备号个数)"
      }
    ]
  },
  "char_device_struct": {
    "cat": "chardev",
    "name": "struct char_device_struct (chrdevs[255] 占号记录)",
    "loc": "fs/char_dev.c:30-165 & gc_hal_kernel_driver.c:1038",
    "role": "chrdevs[255] 主设备号登记表：__register_chrdev_region(199, 0, 256, \"galcore\") 在这里登记，决定 /proc/devices 显示的 '199 galcore'。",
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
        "val": "199 (gc_hal_kernel_parameter.h:485 默认 static uint major = 199；与 vipcore.ko 互斥冲突！)"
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
        "val": "\"galcore\" (/proc/devices 中显示的名称来源)"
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
  "file_operations": {
    "cat": "chardev",
    "name": "struct file_operations (VFS 操作方法虚表 · 全34成员)",
    "loc": "include/linux/fs.h:1822-1865 & gc_hal_kernel_driver.c:919-934 & allocator.c:110",
    "role": "对比三种操作表：inode 出生自带跳板 &def_chr_fops；cdev_map 存驱动真表 &driver_fops (.open/.release/.unlocked_ioctl，无 .mmap)；allocator->anon_file 存极简 tmp_fops (.mmap=tmp_mmap)！",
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
        "val": "def_chr_fops=noop_llseek; driver_fops=NULL (设备无随机 seek)"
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
        "val": "driver_fops=NULL (NPU 事件完成走 ioctl gcvHAL_USER_SIGNAL 阻塞信号，而非 poll)"
      },
      {
        "type": "long (*)(struct file *, unsigned int, unsigned long)",
        "name": "unlocked_ioctl",
        "key": true,
        "val": "★ driver_fops = drv_ioctl (gc_hal_kernel_driver.c:695；唯一 ioctlCode=30000 统一网关)"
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
        "val": "★ driver_fops=NULL！(刻意不提供 .mmap，由 LOCK_VIDEO_MEMORY 在内核调 vm_mmap(Allocator->anon_file, ...))；tmp_fops=.mmap(tmp_mmap)"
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
        "val": "★ def_chr_fops=chrdev_open → replace_fops 后=drv_open (gc_hal_kernel_driver.c:565)"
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
        "val": "★ driver_fops = drv_release (gc_hal_kernel_driver.c:626，解绑进程与 kfree private_data)"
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
        "val": "NULL (使用内核默认 fdinfo 展示，内核内部显存汇总在 debugfs)"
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
  "super_block": {
    "cat": "uapi_vfs",
    "name": "struct super_block (文件系统超级块 · devtmpfs 真身)",
    "loc": "linux/include/linux/fs.h:1188-1315 & drivers/base/devtmpfs.c:66-95",
    "role": "区分设备与文件归属：/dev/galcore 的 s_type->name = \"devtmpfs\"，而 gckOS_ImportAllocators 内部 vm_mmap 使用的 [galcore] 匿名文件属于 \"anon_inodefs\"。",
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
  "path": {
    "cat": "uapi_vfs",
    "name": "struct path (挂载点 + 目录项二元组)",
    "loc": "linux/include/linux/path.h:8-11",
    "role": "VFS 精确定位文件的标准句柄对：哪个挂载树(mnt)下的哪个目录节点(dentry)。",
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
        "val": "★ 指向 \"galcore\" 的目录项 dentry"
      }
    ]
  },
  "dentry": {
    "cat": "uapi_vfs",
    "name": "struct dentry (第1列 · VFS 目录项缓存节点)",
    "loc": "linux/include/linux/dcache.h:82-114",
    "role": "属于 VFS dcache（由 viv_char_device_node_create() -> device_create(\"galcore\") 触发 devtmpfs 建出）。只管名字层级 /dev/galcore，不含设备号和 driver_fops。",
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
        "val": "指向 /dev 根目录 dentry"
      },
      {
        "type": "struct qstr",
        "name": "d_name",
        "key": true,
        "sub": "qstr",
        "subLbl": "▸ 展开 struct qstr",
        "val": "★ 存当前文件名 \"galcore\" 及哈希值"
      },
      {
        "type": "struct inode *",
        "name": "d_inode",
        "key": true,
        "sub": "inode",
        "subLbl": "▸ 展开 struct inode (去列2!)",
        "val": "★ 通往第2列的指针！指向包含 i_rdev=199:0 的 inode"
      },
      {
        "type": "unsigned char",
        "name": "d_iname[DNAME_INLINE_LEN]",
        "key": false,
        "val": "短名内联数组 (\"galcore\" 直接放这里)"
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
  "inode": {
    "cat": "uapi_vfs",
    "name": "struct inode (第2列 · devtmpfs/VFS 索引节点)",
    "loc": "linux/include/linux/fs.h:639-749 & fs/inode.c:2336",
    "role": "由 device_create(gpu_class, NULL, MKDEV(199,0), NULL, \"galcore\") → devtmpfsd → vfs_mknod → init_special_inode 创建并静态留在内存中，绑定 i_rdev=199:0 与跳板 &def_chr_fops。",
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
        "val": "★ MKDEV(199, 0) = 199:0！chrdev_open 跨往 cdev_map->probes[199] 的唯一整数依据"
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
  "file": {
    "cat": "uapi_vfs",
    "name": "struct file (第3列 · 每次 open() 动态分配的打开实例)",
    "loc": "linux/include/linux/fs.h:992-1031 & fs/open.c:932-951",
    "role": "注意区分两类 file：① 用户每次 open(\"/dev/galcore\") 动态建出 file#1（f_op=&driver_fops, private_data=gcsHAL_PRIVATE_DATA*）；② gckOS_ImportAllocators 建的内部匿名 Allocator->anon_file（专供 vm_mmap）。",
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
        "val": "★ { mnt: devtmpfs, dentry: \"galcore\" }"
      },
      {
        "type": "struct inode *",
        "name": "f_inode",
        "key": true,
        "sub": "inode",
        "subLbl": "▸ 展开 struct inode (连列2)",
        "val": "★ 指向 devtmpfs 里的 inode (i_rdev=199:0)"
      },
      {
        "type": "const struct file_operations *",
        "name": "f_op",
        "key": true,
        "sub": "file_operations",
        "subLbl": "▸ 展开 f_op 操作表",
        "val": "open() 时先 &def_chr_fops → chrdev_open replace_fops 改为 &driver_fops！"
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
        "sub": "gcsHAL_PRIVATE_DATA",
        "subLbl": "▸ 展开 gcsHAL_PRIVATE_DATA",
        "val": "★ drv_open 存入 struct _gcsHAL_PRIVATE_DATA * (持 pidOpen / device)"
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
  "device": {
    "cat": "chardev",
    "name": "struct device (设备模型核心抽象 · devtmpfs 创建触发源 · 全36核心成员)",
    "loc": "linux/include/linux/device.h:705-808",
    "role": "device_create(gpu_class, NULL, MKDEV(199,0), NULL, \"galcore\") 创建此结构体，填入 dev->devt=199:0 与 class=gpu_class，触发 devtmpfsd 生成 /dev/galcore！",
    "fields": [
      {
        "type": "struct kobject",
        "name": "kobj",
        "key": true,
        "sub": "kobject",
        "subLbl": "▸ 展开 struct kobject",
        "val": "★ 内嵌 kobject，注册进 /sys/devices/virtual/graphics_class/galcore"
      },
      {
        "type": "struct device *",
        "name": "parent",
        "key": false,
        "sub": "device",
        "subLbl": "▸ 展开 parent device",
        "val": "NULL (或挂载于 platform_device)"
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
        "val": "★ MKDEV(199, 0)！devtmpfsd 看到 devt!=0 即创建 /dev/galcore 节点！"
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
        "val": "★ gpu_class (gc_hal_kernel_driver.c:1055 创建 /sys/class/graphics_class/)"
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
  "kobject": {
    "cat": "chardev",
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
  "kref": {
    "cat": "prim",
    "name": "struct kref (内核原子引用计数基础原语 · 全1成员)",
    "loc": "linux/include/linux/kref.h:19-21",
    "role": "Linux 内核原子引用计数原语（如 struct kobject、struct dma_buf、struct device 内嵌 kref；注意 galcore 内部 gcsALLOCATOR 无 kref，而 LINUX_MDL 使用 atomic_t refs）。",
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
    "role": "Linux 双向循环侵入式链表：在 galcore 中用于 Os->allocatorList (连接 5 大 gcsALLOCATOR)、Os->mdlHead (全局 LINUX_MDL) 与 reserved_mem.region。",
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
  "sg_table": {
    "cat": "prim",
    "name": "struct sg_table (DMA 分散/聚拢散列表头 · 全3成员)",
    "loc": "linux/include/linux/scatterlist.h:39-43",
    "role": "由 dma_buf_map_attachment() 返回给外设驱动：描述一段 buffer 在物理/DMA 总线上的连续或分段片段集合。",
    "fields": [
      {
        "type": "struct scatterlist *",
        "name": "sgl",
        "key": true,
        "sub": "scatterlist",
        "subLbl": "▸ 展开 struct scatterlist",
        "val": "★ 指向物理散页条目数组首元素"
      },
      {
        "type": "unsigned int",
        "name": "nents",
        "key": true,
        "val": "经 IOMMU/DMA 合并映射后的有效段数 (连续内存时 = 1)"
      },
      {
        "type": "unsigned int",
        "name": "orig_nents",
        "key": false,
        "val": "原始 sg_alloc_table 分配的物理段数"
      }
    ]
  },
  "mutex": {
    "cat": "prim",
    "name": "struct mutex (可睡眠内核互斥锁 · 全5成员)",
    "loc": "linux/include/linux/mutex.h:64-77",
    "role": "可睡眠内核互斥锁：在 galcore 中保护 Device->commitMutex (命令提交互斥锁)、Os->mdlMutex、Mdl->mapsMutex 与内核 cdev_map->lock。",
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
  "class": {
    "cat": "chardev",
    "name": "struct class (sysfs /sys/class/<name> 类模型 · 全12成员)",
    "loc": "linux/include/linux/device/class.h & gc_hal_kernel_driver.c:1055",
    "role": "S4 阶段 viv_char_device_node_create() 调用 class_create(\"graphics_class\") 在 /sys/class/graphics_class/ 下注册设备类；随后 device_create() 在其下挂载 galcore -> dev=199:0 符号链接！",
    "fields": [
      {
        "type": "const char *",
        "name": "name",
        "key": true,
        "val": "★ \"graphics_class\" → /sys/class/graphics_class/"
      },
      {
        "type": "const struct attribute_group **",
        "name": "class_groups",
        "key": false,
        "val": "graphics_class 目录默认属性组 (NULL)"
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
        "val": "NULL (直接按 device_create 参数名 \"galcore\" 在 /dev/ 根目录建节点，故无二层子目录)"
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
  "kobj_type": {
    "cat": "chardev",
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
        "val": "默认 sysfs 属性组 (如 dev 文件显示 199:0)"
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
  "qstr": {
    "cat": "uapi_vfs",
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
        "val": "\"galcore\""
      }
    ]
  },
  "scatterlist": {
    "cat": "prim",
    "name": "struct scatterlist (单段物理散页描述符 · 全6成员)",
    "loc": "linux/include/linux/scatterlist.h:11-22",
    "role": "每个条目通过页指针 + 页内偏移 + 长度记录源页，并存 dma_map_sg() 翻译出的硬件总线 DMA 地址。",
    "fields": [
      {
        "type": "unsigned long",
        "name": "page_link",
        "key": true,
        "val": "低 2 位存 SG_CHAIN/SG_END，高位存 struct page *"
      },
      {
        "type": "unsigned int",
        "name": "offset",
        "key": false,
        "val": "起始页内字节偏移"
      },
      {
        "type": "unsigned int",
        "name": "length",
        "key": true,
        "val": "本物理片段字节长度"
      },
      {
        "type": "dma_addr_t",
        "name": "dma_address",
        "key": true,
        "val": "★ 写入外设硬件寄存器的 DMA 总线物理地址!"
      },
      {
        "type": "unsigned int",
        "name": "dma_length",
        "key": false,
        "val": "#ifdef CONFIG_NEED_SG_DMA_LENGTH 映射后 DMA 长度"
      },
      {
        "type": "unsigned int",
        "name": "dma_flags",
        "key": false,
        "val": "#ifdef CONFIG_NEED_SG_DMA_FLAGS"
      }
    ]
  },
  "vfsmount": {
    "cat": "uapi_vfs",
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
  "gckGALDEVICE": {
    "cat": "kernel_drv",
    "name": "struct _gckGALDEVICE (galcore 全局唯一总设备壳) (全45成员)",
    "loc": "packages/unify-9200O/hal/os/linux/kernel/gc_hal_kernel_device.h:74-146",
    "role": "全局单例 (1)：统一管理 5 个内存池基址(含 0x180000000 128MB 预留低址池)、platform 与双核总控 gckDEVICE。",
    "fields": [
      {
        "type": "gckOS",
        "name": "os",
        "key": true,
        "val": "gckOS 抽象对象（持 5 个内存分配器列表与 platform 引用）"
      },
      {
        "type": "gcsPLATFORM *",
        "name": "platform",
        "key": true,
        "val": "★ 指向 struct _gcsPLATFORM（tps,npu DT 与双核时钟控制）",
        "sub": "gcsPLATFORM",
        "subLbl": "▸ 展开 gcsPLATFORM"
      },
      {
        "type": "gctPHYS_ADDR_T",
        "name": "internalBase",
        "key": false,
        "val": "声明字段 (gctPHYS_ADDR_T)"
      },
      {
        "type": "gctSIZE_T",
        "name": "internalSize",
        "key": false,
        "val": "声明字段 (gctSIZE_T)"
      },
      {
        "type": "gctPHYS_ADDR",
        "name": "internalPhysical",
        "key": false,
        "val": "声明字段 (gctPHYS_ADDR)"
      },
      {
        "type": "gctUINT32",
        "name": "internalPhysName",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gctPOINTER",
        "name": "internalLogical",
        "key": false,
        "val": "声明字段 (gctPOINTER)"
      },
      {
        "type": "gckVIDMEM",
        "name": "internalVidMem",
        "key": false,
        "val": "声明字段 (gckVIDMEM)"
      },
      {
        "type": "gctPHYS_ADDR_T",
        "name": "externalBase[gcdDEVICE_COUNT]",
        "key": false,
        "val": "声明字段 (gctPHYS_ADDR_T)"
      },
      {
        "type": "gctSIZE_T",
        "name": "externalSize[gcdDEVICE_COUNT]",
        "key": false,
        "val": "声明字段 (gctSIZE_T)"
      },
      {
        "type": "gctPHYS_ADDR",
        "name": "externalPhysical[gcdDEVICE_COUNT]",
        "key": false,
        "val": "声明字段 (gctPHYS_ADDR)"
      },
      {
        "type": "gctUINT32",
        "name": "externalPhysName[gcdDEVICE_COUNT]",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gckVIDMEM",
        "name": "externalVidMem[gcdDEVICE_COUNT]",
        "key": false,
        "val": "声明字段 (gckVIDMEM)"
      },
      {
        "type": "gctPHYS_ADDR_T",
        "name": "extSRAMBases[gcvSRAM_EXT_COUNT]",
        "key": false,
        "val": "声明字段 (gctPHYS_ADDR_T)"
      },
      {
        "type": "gctSIZE_T",
        "name": "extSRAMSizes[gcvSRAM_EXT_COUNT]",
        "key": false,
        "val": "声明字段 (gctSIZE_T)"
      },
      {
        "type": "gctPHYS_ADDR",
        "name": "extSRAMPhysicals[gcvSRAM_EXT_COUNT]",
        "key": false,
        "val": "声明字段 (gctPHYS_ADDR)"
      },
      {
        "type": "gckVIDMEM",
        "name": "extSRAMVidMems[gcvSRAM_EXT_COUNT]",
        "key": false,
        "val": "声明字段 (gckVIDMEM)"
      },
      {
        "type": "gctPHYS_ADDR_T",
        "name": "contiguousBases[gcdSYSTEM_RESERVE_COUNT]",
        "key": false,
        "val": "声明字段 (gctPHYS_ADDR_T)"
      },
      {
        "type": "gctSIZE_T",
        "name": "contiguousSizes[gcdSYSTEM_RESERVE_COUNT]",
        "key": false,
        "val": "声明字段 (gctSIZE_T)"
      },
      {
        "type": "gctPHYS_ADDR",
        "name": "contiguousPhysicals[gcdSYSTEM_RESERVE_COUNT]",
        "key": false,
        "val": "声明字段 (gctPHYS_ADDR)"
      },
      {
        "type": "gctUINT32",
        "name": "contiguousPhysNames[gcdSYSTEM_RESERVE_COUNT]",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gctPOINTER",
        "name": "contiguousLogicals[gcdSYSTEM_RESERVE_COUNT]",
        "key": false,
        "val": "声明字段 (gctPOINTER)"
      },
      {
        "type": "gckVIDMEM",
        "name": "contiguousVidMems[gcdSYSTEM_RESERVE_COUNT]",
        "key": false,
        "val": "声明字段 (gckVIDMEM)"
      },
      {
        "type": "gctPHYS_ADDR_T",
        "name": "requestedContiguousBases[gcdSYSTEM_RESERVE_COUNT]",
        "key": false,
        "val": "声明字段 (gctPHYS_ADDR_T)"
      },
      {
        "type": "gctSIZE_T",
        "name": "requestedContiguousSizes[gcdSYSTEM_RESERVE_COUNT]",
        "key": false,
        "val": "声明字段 (gctSIZE_T)"
      },
      {
        "type": "gctPHYS_ADDR_T",
        "name": "lowContiguousBase",
        "key": true,
        "val": "★ Intchains 实机硬编码 0x180000000 (6GB 物理地址)"
      },
      {
        "type": "gctSIZE_T",
        "name": "lowContiguousSize",
        "key": true,
        "val": "★ 0x8000000 (128MB)，<=1GB 全走 32VA GPU 地址 0xC0000000"
      },
      {
        "type": "gctPHYS_ADDR",
        "name": "lowContiguousPhysical",
        "key": false,
        "val": "声明字段 (gctPHYS_ADDR)"
      },
      {
        "type": "gctUINT32",
        "name": "lowContiguousPhysName",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gckVIDMEM",
        "name": "lowContiguousVidMem",
        "key": false,
        "val": "声明字段 (gckVIDMEM)"
      },
      {
        "type": "gctPHYS_ADDR_T",
        "name": "exclusiveBase[gcdDEVICE_COUNT]",
        "key": false,
        "val": "声明字段 (gctPHYS_ADDR_T)"
      },
      {
        "type": "gctSIZE_T",
        "name": "exclusiveSize[gcdDEVICE_COUNT]",
        "key": false,
        "val": "声明字段 (gctSIZE_T)"
      },
      {
        "type": "gctPHYS_ADDR",
        "name": "exclusivePhysical[gcdDEVICE_COUNT]",
        "key": false,
        "val": "声明字段 (gctPHYS_ADDR)"
      },
      {
        "type": "gctUINT32",
        "name": "exclusivePhysName[gcdDEVICE_COUNT]",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gctPOINTER",
        "name": "exclusiveLogical[gcdDEVICE_COUNT]",
        "key": false,
        "val": "声明字段 (gctPOINTER)"
      },
      {
        "type": "gckVIDMEM",
        "name": "exclusiveVidMem[gcdDEVICE_COUNT]",
        "key": false,
        "val": "声明字段 (gckVIDMEM)"
      },
      {
        "type": "gcsDEBUGFS_DIR",
        "name": "debugfsDir",
        "key": false,
        "val": "声明字段 (gcsDEBUGFS_DIR)"
      },
      {
        "type": "gckDEVICE",
        "name": "devices[gcdDEVICE_COUNT]",
        "key": true,
        "val": "★ 指向 struct _gcsDEVICE (1 个双核 NPU 设备实体)",
        "sub": "gcsDEVICE",
        "subLbl": "▸ 展开 gcsDEVICE"
      },
      {
        "type": "gctINT32",
        "name": "devIDs[gcdDEVICE_COUNT]",
        "key": false,
        "val": "声明字段 (gctINT32)"
      },
      {
        "type": "gctUINT",
        "name": "devCount",
        "key": true,
        "val": "实机 = 1（devCoreCounts={16,0}，2 个 NPU core 同归该 device）"
      },
      {
        "type": "gcsMODULE_PARAMETERS",
        "name": "args",
        "key": true,
        "val": "驱动模块加载与 DT 参数包（major=199, contiguousBase 等）"
      },
      {
        "type": "gctaOS",
        "name": "taos",
        "key": false,
        "val": "声明字段 (gctaOS)"
      },
      {
        "type": "gctBOOL",
        "name": "gotoShutdown",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "void *",
        "name": "drm",
        "key": false,
        "val": "声明字段 (void *)"
      },
      {
        "type": "viv_ttm_t",
        "name": "ttm",
        "key": false,
        "val": "声明字段 (viv_ttm_t)"
      }
    ]
  },
  "gcsHAL_PRIVATE_DATA": {
    "cat": "kernel_drv",
    "name": "struct _gcsHAL_PRIVATE_DATA (filp->private_data 进程上下文) (全4成员)",
    "loc": "packages/unify-9200O/hal/os/linux/kernel/gc_hal_kernel_device.h:148-158",
    "role": "每进程打开基数 K：每次 open('/dev/galcore') 在 drv_open() 内 kmalloc 并挂到 file->private_data。",
    "fields": [
      {
        "type": "gckGALDEVICE",
        "name": "device",
        "key": true,
        "val": "回指全局 gckGALDEVICE",
        "sub": "gckGALDEVICE",
        "subLbl": "▸ 展开 gckGALDEVICE"
      },
      {
        "type": "gctUINT32",
        "name": "pidOpen",
        "key": true,
        "val": "打开 /dev/galcore 的用户进程 PID（用于 release 清理句柄数据库）"
      },
      {
        "type": "gctBOOL",
        "name": "isLocked",
        "key": true,
        "val": "记录本次 fd 是否持有 commitMutex"
      },
      {
        "type": "gctUINT32",
        "name": "devIndex",
        "key": true,
        "val": "该设备号映射索引（多 device 场景区分；双核单 device 为 0）"
      }
    ]
  },
  "gcsPLATFORM": {
    "cat": "kernel_drv",
    "name": "struct _gcsPLATFORM (SoC 平台钩子绑定) (全9成员)",
    "loc": "packages/unify-9200O/hal/os/linux/kernel/gc_hal_kernel_platform.h:384-402",
    "role": "连接通用 Vivante 驱动与 TPS EA6530 Board DTS (tps,npu) 的唯一桥梁。",
    "fields": [
      {
        "type": "struct platform_device *",
        "name": "device",
        "key": true,
        "val": "Linux struct platform_device *（匹配 ea65xx.dtsi vip_npu）"
      },
      {
        "type": "struct platform_driver *",
        "name": "driver",
        "key": true,
        "val": "声明字段 (struct platform_driver *)"
      },
      {
        "type": "const char *",
        "name": "name",
        "key": false,
        "val": "声明字段 (const char *)"
      },
      {
        "type": "gcsPLATFORM_OPERATIONS *",
        "name": "ops",
        "key": true,
        "val": "★ 指向 default_ops（_AdjustParam / _GetGPUPhysical / _set_clock / _set_power）",
        "sub": "gcsPLATFORM_OPERATIONS",
        "subLbl": "▸ 展开 gcsPLATFORM_OPERATIONS"
      },
      {
        "type": "gckDEVICE",
        "name": "dev",
        "key": false,
        "val": "声明字段 (gckDEVICE)"
      },
      {
        "type": "gctUINT32",
        "name": "flagBits",
        "key": true,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gctUINT32",
        "name": "coreCount",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "void *",
        "name": "priv",
        "key": false,
        "val": "声明字段 (void *)"
      },
      {
        "type": "gcsMODULE_PARAMETERS",
        "name": "params",
        "key": false,
        "val": "声明字段 (gcsMODULE_PARAMETERS)"
      }
    ]
  },
  "gcsPLATFORM_OPERATIONS": {
    "cat": "kernel_drv",
    "name": "struct _gcsPLATFORM_OPERATIONS (平台回调表 · 全 15 槽位) (全16成员)",
    "loc": "packages/unify-9200O/hal/os/linux/kernel/gc_hal_kernel_platform.h:197-382",
    "role": "平台适配虚表共 15 槽位；gc_hal_kernel_platform_default.c 实际绑定 4/15 生效。",
    "fields": [
      {
        "type": "gceSTATUS (*)(gcsPLATFORM *Platform, gcsMODULE_PARAMETERS *Args)",
        "name": "adjustParam",
        "key": true,
        "val": "★ _AdjustParam() -> gpu_parse_dt() + gpu_add_power_domains()"
      },
      {
        "type": "gceSTATUS (*)(gcsPLATFORM *Platform)",
        "name": "getPower",
        "key": false,
        "val": "声明字段 (gceSTATUS (*)(gcsPLATFORM *Platform))"
      },
      {
        "type": "gceSTATUS (*)(gcsPLATFORM *Platform)",
        "name": "putPower",
        "key": false,
        "val": "声明字段 (gceSTATUS (*)(gcsPLATFORM *Platform))"
      },
      {
        "type": "gceSTATUS (*)(gcsPLATFORM *Platform, gctUINT32 DevIndex, gceCORE GPU, gctBOOL Enable)",
        "name": "setPower",
        "key": true,
        "val": "★ Intchains 改为空桩：return gcvSTATUS_OK;"
      },
      {
        "type": "gceSTATUS (*)(gcsPLATFORM *Platform, gctUINT32 DevIndex, gceCORE GPU, gctBOOL Enable)",
        "name": "setClock",
        "key": true,
        "val": "★ _set_clock() 开关 gpd.gclk[sub_index] core/shader 时钟"
      },
      {
        "type": "gceSTATUS (*)(gcsPLATFORM *Platform, gctUINT32 DevIndex, gceCORE GPU)",
        "name": "reset",
        "key": false,
        "val": "声明字段 (gceSTATUS (*)(gcsPLATFORM *Platform, gctUINT32 DevIndex, gceCORE GPU))"
      },
      {
        "type": "gceSTATUS (*)(gcsPLATFORM *Platform, gctPHYS_ADDR_T CPUPhysical, gctPHYS_ADDR_T *GPUPhysical)",
        "name": "getGPUPhysical",
        "key": true,
        "val": "★ _GetGPUPhysical()：DT 模式直通 *GPUPhysical = CPUPhysical"
      },
      {
        "type": "gceSTATUS (*)(gcsPLATFORM *Platform, gctPHYS_ADDR_T GPUPhysical, gctPHYS_ADDR_T *CPUPhysical)",
        "name": "getCPUPhysical",
        "key": false,
        "val": "声明字段 (gceSTATUS (*)(gcsPLATFORM *Platform, gctPHYS_ADDR_T GPUPhysical, gctPHYS_ADDR_T *CPUPhysical))"
      },
      {
        "type": "gceSTATUS (*)(struct vm_area_struct *vma)",
        "name": "adjustProt",
        "key": false,
        "val": "声明字段 (gceSTATUS (*)(struct vm_area_struct *vma))"
      },
      {
        "type": "gceSTATUS (*)(gcsPLATFORM *Platform)",
        "name": "shrinkMemory",
        "key": false,
        "val": "声明字段 (gceSTATUS (*)(gcsPLATFORM *Platform))"
      },
      {
        "type": "gceSTATUS (*)(gcsPLATFORM *Platform, gceVIDMEM_TYPE Type, gctUINT32_PTR PolicyID, gctUINT32_PTR AXIConfig)",
        "name": "getPolicyID",
        "key": false,
        "val": "声明字段 (gceSTATUS (*)(gcsPLATFORM *Platform, gceVIDMEM_TYPE Type, gctUINT32_PTR PolicyID, gctUINT32_PTR AXIConfig))"
      },
      {
        "type": "void (*)(gcsPLATFORM *Platform, gceCACHEOPERATION Operation)",
        "name": "externalCacheOperation",
        "key": false,
        "val": "声明字段 (void (*)(gcsPLATFORM *Platform, gceCACHEOPERATION Operation))"
      },
      {
        "type": "gceSTATUS (*)(gctPOINTER Object, IN gcsDMA_TRANS_INFO *Info)",
        "name": "dmaCopy",
        "key": false,
        "val": "声明字段 (gceSTATUS (*)(gctPOINTER Object, IN gcsDMA_TRANS_INFO *Info))"
      },
      {
        "type": "gceSTATUS (*)(gcsPLATFORM *Platform)",
        "name": "dmaInit",
        "key": false,
        "val": "声明字段 (gceSTATUS (*)(gcsPLATFORM *Platform))"
      },
      {
        "type": "gceSTATUS (*)(gcsPLATFORM *Platform)",
        "name": "dmaExit",
        "key": false,
        "val": "声明字段 (gceSTATUS (*)(gcsPLATFORM *Platform))"
      },
      {
        "type": "gceSTATUS (*)(gcsPLATFORM *Platform, gctUINT32 *Count)",
        "name": "switchCoreCount",
        "key": false,
        "val": "声明字段 (gceSTATUS (*)(gcsPLATFORM *Platform, gctUINT32 *Count))"
      }
    ]
  },
  "gcsDEVICE": {
    "cat": "kernel_drv",
    "name": "struct _gcsDEVICE / gckDEVICE (双核 NPU 共享资源容器) (全77成员)",
    "loc": "packages/unify-9200O/hal/kernel/gc_hal_kernel.h:1353-1499",
    "role": "实机单例 (1)：同一物理 Chip 下挂双核 kernels[0](npu1)+kernels[1](npu2) 与共享 40VA mmus[]。",
    "fields": [
      {
        "type": "gctUINT",
        "name": "id",
        "key": true,
        "val": "声明字段 (gctUINT)"
      },
      {
        "type": "gctUINT",
        "name": "platformIndex",
        "key": false,
        "val": "声明字段 (gctUINT)"
      },
      {
        "type": "gcsCORE_INFO",
        "name": "coreInfoArray[gcvCORE_COUNT]",
        "key": false,
        "val": "声明字段 (gcsCORE_INFO)"
      },
      {
        "type": "gctUINT32",
        "name": "coreNum",
        "key": true,
        "val": "实机 = 2（npu1 @0xc7000000 + npu2 @0xc7800000）"
      },
      {
        "type": "gcsCORE_LIST",
        "name": "map[gcvHARDWARE_NUM_TYPES]",
        "key": false,
        "val": "声明字段 (gcsCORE_LIST)"
      },
      {
        "type": "gceHARDWARE_TYPE",
        "name": "defaultHwType",
        "key": false,
        "val": "声明字段 (gceHARDWARE_TYPE)"
      },
      {
        "type": "gckOS",
        "name": "os",
        "key": false,
        "val": "声明字段 (gckOS)"
      },
      {
        "type": "gckDB",
        "name": "database",
        "key": true,
        "val": "★ gckDB 显存/信号句柄数据库（关联进程 PID）",
        "sub": "gckDB",
        "subLbl": "▸ 展开 gckDB"
      },
      {
        "type": "gckMMU",
        "name": "mmus[gcvHARDWARE_NUM_TYPES]",
        "key": true,
        "val": "★ gckMMU[]：开启 40VA 时强制 sharedPageTable=1, processPageTable=0 全核共享",
        "sub": "gckMMU",
        "subLbl": "▸ 展开 gckMMU"
      },
      {
        "type": "gckCOMMAND",
        "name": "commands[gcvHARDWARE_NUM_TYPES]",
        "key": false,
        "val": "声明字段 (gckCOMMAND)",
        "sub": "gckCOMMAND",
        "subLbl": "▸ 展开 gckCOMMAND"
      },
      {
        "type": "gckKERNEL",
        "name": "kernels[gcvCORE_COUNT]",
        "key": true,
        "val": "★ kernels[0]=gckKERNEL(npu1), kernels[1]=gckKERNEL(npu2)",
        "sub": "gckKERNEL",
        "subLbl": "▸ 展开 gckKERNEL"
      },
      {
        "type": "gctUINT32",
        "name": "extSRAMIndex",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gctPHYS_ADDR_T",
        "name": "sRAMBases[gcvCORE_COUNT][gcvSRAM_INTER_COUNT]",
        "key": false,
        "val": "声明字段 (gctPHYS_ADDR_T)"
      },
      {
        "type": "gctUINT32",
        "name": "sRAMSizes[gcvCORE_COUNT][gcvSRAM_INTER_COUNT]",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gctADDRESS",
        "name": "sRAMBaseAddresses[gcvCORE_COUNT][gcvSRAM_INTER_COUNT]",
        "key": false,
        "val": "声明字段 (gctADDRESS)"
      },
      {
        "type": "gctBOOL",
        "name": "sRAMPhysFaked[gcvCORE_COUNT][gcvSRAM_INTER_COUNT]",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gctPHYS_ADDR_T",
        "name": "extSRAMBases[gcvSRAM_EXT_COUNT]",
        "key": false,
        "val": "声明字段 (gctPHYS_ADDR_T)"
      },
      {
        "type": "gctPHYS_ADDR_T",
        "name": "extSRAMGPUBases[gcvSRAM_EXT_COUNT]",
        "key": false,
        "val": "声明字段 (gctPHYS_ADDR_T)"
      },
      {
        "type": "gctUINT32",
        "name": "extSRAMSizes[gcvSRAM_EXT_COUNT]",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gctADDRESS",
        "name": "extSRAMBaseAddresses[gcvSRAM_EXT_COUNT]",
        "key": false,
        "val": "声明字段 (gctADDRESS)"
      },
      {
        "type": "gctPHYS_ADDR",
        "name": "extSRAMPhysicals[gcvSRAM_EXT_COUNT]",
        "key": false,
        "val": "声明字段 (gctPHYS_ADDR)"
      },
      {
        "type": "gctUINT32",
        "name": "extSRAMGPUPhysNames[gcvSRAM_EXT_COUNT]",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gckVIDMEM",
        "name": "extSRAMVidMems[gcvSRAM_EXT_COUNT]",
        "key": false,
        "val": "声明字段 (gckVIDMEM)"
      },
      {
        "type": "gctUINT",
        "name": "showSRAMMapInfo",
        "key": false,
        "val": "声明字段 (gctUINT)"
      },
      {
        "type": "gctPOINTER",
        "name": "stuckDumpMutex",
        "key": false,
        "val": "声明字段 (gctPOINTER)"
      },
      {
        "type": "gctPOINTER",
        "name": "commitMutex",
        "key": true,
        "val": "声明字段 (gctPOINTER)"
      },
      {
        "type": "gctPOINTER",
        "name": "powerMutex",
        "key": false,
        "val": "声明字段 (gctPOINTER)"
      },
      {
        "type": "gctPOINTER",
        "name": "recoveryMutex",
        "key": false,
        "val": "声明字段 (gctPOINTER)"
      },
      {
        "type": "gctUINT32",
        "name": "memIndex",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gctPHYS_ADDR_T",
        "name": "contiguousBases[gcdSYSTEM_RESERVE_COUNT]",
        "key": false,
        "val": "声明字段 (gctPHYS_ADDR_T)"
      },
      {
        "type": "gctSIZE_T",
        "name": "contiguousSizes[gcdSYSTEM_RESERVE_COUNT]",
        "key": false,
        "val": "声明字段 (gctSIZE_T)"
      },
      {
        "type": "gctPHYS_ADDR",
        "name": "contiguousPhysicals[gcdSYSTEM_RESERVE_COUNT]",
        "key": false,
        "val": "声明字段 (gctPHYS_ADDR)"
      },
      {
        "type": "gctUINT32",
        "name": "contiguousPhysNames[gcdSYSTEM_RESERVE_COUNT]",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gckVIDMEM",
        "name": "contiguousVidMems[gcdSYSTEM_RESERVE_COUNT]",
        "key": false,
        "val": "声明字段 (gckVIDMEM)"
      },
      {
        "type": "gctPHYS_ADDR_T",
        "name": "lowContiguousBase",
        "key": false,
        "val": "声明字段 (gctPHYS_ADDR_T)"
      },
      {
        "type": "gctSIZE_T",
        "name": "lowContiguousSize",
        "key": false,
        "val": "声明字段 (gctSIZE_T)"
      },
      {
        "type": "gctPHYS_ADDR_T",
        "name": "exclusiveBase",
        "key": false,
        "val": "声明字段 (gctPHYS_ADDR_T)"
      },
      {
        "type": "gctSIZE_T",
        "name": "exclusiveSize",
        "key": false,
        "val": "声明字段 (gctSIZE_T)"
      },
      {
        "type": "gctPHYS_ADDR",
        "name": "exclusivePhysical",
        "key": false,
        "val": "声明字段 (gctPHYS_ADDR)"
      },
      {
        "type": "gctUINT32",
        "name": "exclusivePhysName",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gctPOINTER",
        "name": "exclusiveLogical",
        "key": false,
        "val": "声明字段 (gctPOINTER)"
      },
      {
        "type": "gckVIDMEM",
        "name": "exclusiveVidMem",
        "key": false,
        "val": "声明字段 (gckVIDMEM)"
      },
      {
        "type": "gctPHYS_ADDR_T",
        "name": "externalBase",
        "key": false,
        "val": "声明字段 (gctPHYS_ADDR_T)"
      },
      {
        "type": "gctSIZE_T",
        "name": "externalSize",
        "key": false,
        "val": "声明字段 (gctSIZE_T)"
      },
      {
        "type": "gctPHYS_ADDR",
        "name": "externalPhysical",
        "key": false,
        "val": "声明字段 (gctPHYS_ADDR)"
      },
      {
        "type": "gctUINT32",
        "name": "externalPhysName",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gctPOINTER",
        "name": "externalLogical",
        "key": false,
        "val": "声明字段 (gctPOINTER)"
      },
      {
        "type": "gckVIDMEM",
        "name": "externalVidMem",
        "key": false,
        "val": "声明字段 (gckVIDMEM)"
      },
      {
        "type": "gctINT",
        "name": "irqLines[gcvCORE_COUNT]",
        "key": true,
        "val": "声明字段 (gctINT)"
      },
      {
        "type": "gctBOOL",
        "name": "isrInitializeds[gcvCORE_COUNT]",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gctPOINTER",
        "name": "isrThread[gcvCORE_COUNT]",
        "key": false,
        "val": "声明字段 (gctPOINTER)"
      },
      {
        "type": "gctBOOL",
        "name": "killIsrThread",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gctPOINTER",
        "name": "registerBases[gcvCORE_COUNT]",
        "key": false,
        "val": "声明字段 (gctPOINTER)"
      },
      {
        "type": "gctSIZE_T",
        "name": "registerSizes[gcvCORE_COUNT]",
        "key": false,
        "val": "声明字段 (gctSIZE_T)"
      },
      {
        "type": "gctPOINTER",
        "name": "registerBasesMapped[gcvCORE_COUNT]",
        "key": true,
        "val": "声明字段 (gctPOINTER)"
      },
      {
        "type": "gctUINT64",
        "name": "requestedRegisterMemBases[gcvCORE_COUNT]",
        "key": false,
        "val": "声明字段 (gctUINT64)"
      },
      {
        "type": "gctSIZE_T",
        "name": "requestedRegisterMemSizes[gcvCORE_COUNT]",
        "key": false,
        "val": "声明字段 (gctSIZE_T)"
      },
      {
        "type": "gctUINT32",
        "name": "baseAddress",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gctUINT32",
        "name": "physBase",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gctUINT32",
        "name": "physSize",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gctPOINTER",
        "name": "threadCtxts[gcvCORE_COUNT]",
        "key": false,
        "val": "声明字段 (gctPOINTER)"
      },
      {
        "type": "gctBOOL",
        "name": "threadInitializeds[gcvCORE_COUNT]",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gceCHIPPOWERSTATE",
        "name": "statesStored[gcvCORE_COUNT]",
        "key": false,
        "val": "声明字段 (gceCHIPPOWERSTATE)"
      },
      {
        "type": "gctUINT32",
        "name": "vidMemIndex",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gctUINT32",
        "name": "sRAMIndex",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gctUINT32",
        "name": "configCoreCount",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gctUINT32",
        "name": "config2DCoreCount",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gctPOINTER",
        "name": "dev",
        "key": false,
        "val": "声明字段 (gctPOINTER)"
      },
      {
        "type": "gctBOOL",
        "name": "showMemInfo",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gctBOOL",
        "name": "processPageTable",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gctPOINTER",
        "name": "atomPriorityID",
        "key": false,
        "val": "声明字段 (gctPOINTER)"
      },
      {
        "type": "gctPOINTER",
        "name": "preemptThread[gcvCORE_COUNT]",
        "key": false,
        "val": "声明字段 (gctPOINTER)"
      },
      {
        "type": "gctBOOL",
        "name": "preemptThreadInits[gcvCORE_COUNT]",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gcsLISTHEAD",
        "name": "fenceList",
        "key": false,
        "val": "声明字段 (gcsLISTHEAD)"
      },
      {
        "type": "gctPOINTER",
        "name": "fenceListMutex",
        "key": false,
        "val": "声明字段 (gctPOINTER)"
      },
      {
        "type": "gctPOINTER",
        "name": "fenceIdr",
        "key": false,
        "val": "声明字段 (gctPOINTER)"
      },
      {
        "type": "spinlock_t",
        "name": "fenceIdrLock",
        "key": false,
        "val": "声明字段 (spinlock_t)"
      }
    ]
  },
  "gckKERNEL": {
    "cat": "kernel_drv",
    "name": "struct _gckKERNEL (单 NPU Core 内核控制对象 · 基数 M=2) (全77成员)",
    "loc": "packages/unify-9200O/hal/kernel/gc_hal_kernel.h:424-584",
    "role": "每核 1 实例（npu1 与 npu2 各 1 个），串联硬件、命令环、29 槽事件队列、MMU 与内存 DB。",
    "fields": [
      {
        "type": "gcsOBJECT",
        "name": "object",
        "key": false,
        "val": "声明字段 (gcsOBJECT)"
      },
      {
        "type": "gckOS",
        "name": "os",
        "key": false,
        "val": "声明字段 (gckOS)"
      },
      {
        "type": "gckDEVICE",
        "name": "device",
        "key": true,
        "val": "声明字段 (gckDEVICE)",
        "sub": "gcsDEVICE",
        "subLbl": "▸ 展开 gcsDEVICE"
      },
      {
        "type": "gckHARDWARE",
        "name": "hardware",
        "key": true,
        "val": "声明字段 (gckHARDWARE)"
      },
      {
        "type": "gceHARDWARE_TYPE",
        "name": "type",
        "key": false,
        "val": "声明字段 (gceHARDWARE_TYPE)"
      },
      {
        "type": "gceCORE",
        "name": "core",
        "key": true,
        "val": "gcvCORE_MAJOR (0=npu1) / gcvCORE_MAJOR+1 (1=npu2)"
      },
      {
        "type": "gctUINT",
        "name": "chipID",
        "key": true,
        "val": "声明字段 (gctUINT)"
      },
      {
        "type": "gctPOINTER",
        "name": "atomBroCoreMask",
        "key": false,
        "val": "声明字段 (gctPOINTER)"
      },
      {
        "type": "gckCOMMAND",
        "name": "command",
        "key": true,
        "val": "★ WAIT-LINK 命令环管理器 gckCOMMAND",
        "sub": "gckCOMMAND",
        "subLbl": "▸ 展开 gckCOMMAND"
      },
      {
        "type": "gckCOMMAND",
        "name": "sharedCommand",
        "key": false,
        "val": "声明字段 (gckCOMMAND)"
      },
      {
        "type": "gckEVENT",
        "name": "eventObj",
        "key": true,
        "val": "★ 29 槽硬件完成/异常事件队列 gckEVENT",
        "sub": "gckEVENT",
        "subLbl": "▸ 展开 gckEVENT"
      },
      {
        "type": "gctPOINTER",
        "name": "context",
        "key": false,
        "val": "声明字段 (gctPOINTER)"
      },
      {
        "type": "gckCOMMAND",
        "name": "asyncCommand",
        "key": false,
        "val": "声明字段 (gckCOMMAND)"
      },
      {
        "type": "gckEVENT",
        "name": "asyncEvent",
        "key": false,
        "val": "声明字段 (gckEVENT)"
      },
      {
        "type": "gckEVENT",
        "name": "parityEvent",
        "key": false,
        "val": "声明字段 (gckEVENT)"
      },
      {
        "type": "gckMMU",
        "name": "mmu",
        "key": true,
        "val": "★ 40VA->40PA MMU 页表控制器 gckMMU",
        "sub": "gckMMU",
        "subLbl": "▸ 展开 gckMMU"
      },
      {
        "type": "gckMMU",
        "name": "mmuCopy",
        "key": false,
        "val": "声明字段 (gckMMU)"
      },
      {
        "type": "gctBOOL",
        "name": "sharedPageTable",
        "key": true,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gctBOOL",
        "name": "processPageTable",
        "key": true,
        "val": "★ 9200O 40VA 下强制被 gc_hal_kernel.c:709 覆写为 0"
      },
      {
        "type": "gctBOOL",
        "name": "switchMmuByCopy",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gctBOOL",
        "name": "flatMapping",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gctPOINTER",
        "name": "atomClients",
        "key": false,
        "val": "声明字段 (gctPOINTER)"
      },
      {
        "type": "gckPROFILER",
        "name": "profiler",
        "key": false,
        "val": "声明字段 (gckPROFILER)"
      },
      {
        "type": "gctPOINTER",
        "name": "debugMutex",
        "key": false,
        "val": "声明字段 (gctPOINTER)"
      },
      {
        "type": "gckDB",
        "name": "db",
        "key": true,
        "val": "声明字段 (gckDB)",
        "sub": "gckDB",
        "subLbl": "▸ 展开 gckDB"
      },
      {
        "type": "gctBOOL",
        "name": "dbCreated",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gctUINT64",
        "name": "resetTimeStamp",
        "key": false,
        "val": "声明字段 (gctUINT64)"
      },
      {
        "type": "gcsTIMER",
        "name": "timers[8]",
        "key": false,
        "val": "声明字段 (gcsTIMER)"
      },
      {
        "type": "gctUINT32",
        "name": "timeOut",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gckDVFS",
        "name": "dvfs",
        "key": false,
        "val": "声明字段 (gckDVFS)"
      },
      {
        "type": "gctHANDLE",
        "name": "timeline",
        "key": false,
        "val": "声明字段 (gctHANDLE)"
      },
      {
        "type": "gctBOOL",
        "name": "recovery",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gctUINT",
        "name": "stuckDump",
        "key": false,
        "val": "声明字段 (gctUINT)"
      },
      {
        "type": "gctUINT32",
        "name": "securityChannel",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gctPOINTER",
        "name": "monitorTimer",
        "key": false,
        "val": "声明字段 (gctPOINTER)"
      },
      {
        "type": "gctBOOL",
        "name": "monitorTimerStop",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gctBOOL",
        "name": "monitoring",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gctUINT32",
        "name": "lastCommitStamp",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gctUINT32",
        "name": "timer",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gctADDRESS",
        "name": "restoreAddress",
        "key": false,
        "val": "声明字段 (gctADDRESS)"
      },
      {
        "type": "gctINT32",
        "name": "restoreMask",
        "key": false,
        "val": "声明字段 (gctINT32)"
      },
      {
        "type": "gckVIDMEM_BLOCK",
        "name": "vidMemBlock",
        "key": false,
        "val": "声明字段 (gckVIDMEM_BLOCK)"
      },
      {
        "type": "gctPOINTER",
        "name": "vidMemBlockMutex",
        "key": false,
        "val": "声明字段 (gctPOINTER)"
      },
      {
        "type": "gctBUFSYNC",
        "name": "bufSyncList",
        "key": false,
        "val": "声明字段 (gctBUFSYNC)"
      },
      {
        "type": "gctPOINTER",
        "name": "bufSyncListMutex",
        "key": false,
        "val": "声明字段 (gctPOINTER)"
      },
      {
        "type": "gctADDRESS",
        "name": "contiguousBaseAddresses[gcdSYSTEM_RESERVE_COUNT]",
        "key": false,
        "val": "声明字段 (gctADDRESS)"
      },
      {
        "type": "gctADDRESS",
        "name": "lowContiguousBaseAddress",
        "key": false,
        "val": "声明字段 (gctADDRESS)"
      },
      {
        "type": "gctADDRESS",
        "name": "externalBaseAddress",
        "key": false,
        "val": "声明字段 (gctADDRESS)"
      },
      {
        "type": "gctADDRESS",
        "name": "internalBaseAddress",
        "key": false,
        "val": "声明字段 (gctADDRESS)"
      },
      {
        "type": "gctADDRESS",
        "name": "exclusiveBaseAddress",
        "key": false,
        "val": "声明字段 (gctADDRESS)"
      },
      {
        "type": "gctADDRESS",
        "name": "extSRAMBaseAddresses[gcvSRAM_EXT_COUNT]",
        "key": false,
        "val": "声明字段 (gctADDRESS)"
      },
      {
        "type": "gctUINT32",
        "name": "sRAMIndex",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gckVIDMEM",
        "name": "sRAMVidMem[gcvSRAM_INTER_COUNT]",
        "key": false,
        "val": "声明字段 (gckVIDMEM)"
      },
      {
        "type": "gctPHYS_ADDR",
        "name": "sRAMPhysical[gcvSRAM_INTER_COUNT]",
        "key": false,
        "val": "声明字段 (gctPHYS_ADDR)"
      },
      {
        "type": "gctADDRESS",
        "name": "sRAMBaseAddresses[gcvSRAM_INTER_COUNT]",
        "key": false,
        "val": "声明字段 (gctADDRESS)"
      },
      {
        "type": "gctUINT32",
        "name": "sRAMSizes[gcvSRAM_INTER_COUNT]",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gctBOOL",
        "name": "sRAMPhysFaked[gcvSRAM_INTER_COUNT]",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gctUINT64",
        "name": "sRAMLoopMode",
        "key": false,
        "val": "声明字段 (gctUINT64)"
      },
      {
        "type": "gctUINT32",
        "name": "timeoutPID",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gctBOOL",
        "name": "threadInitialized",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gctBOOL",
        "name": "killThread",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gctPOINTER",
        "name": "resetStatus",
        "key": false,
        "val": "声明字段 (gctPOINTER)"
      },
      {
        "type": "gctSEMAPHORE",
        "name": "sema",
        "key": false,
        "val": "声明字段 (gctSEMAPHORE)"
      },
      {
        "type": "gctUINT32",
        "name": "devID",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gctBOOL",
        "name": "inShared",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gctUINT32",
        "name": "totalMmuDescNum",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gctUINT32",
        "name": "nextMmuDescId",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gctUINT32 *",
        "name": "mmuDescMap",
        "key": false,
        "val": "声明字段 (gctUINT32 *)"
      },
      {
        "type": "gctPOINTER",
        "name": "mmuDescMutex",
        "key": false,
        "val": "声明字段 (gctPOINTER)"
      },
      {
        "type": "gceVGPU_TYPE",
        "name": "vGPUType",
        "key": false,
        "val": "声明字段 (gceVGPU_TYPE)"
      },
      {
        "type": "gctUINT32",
        "name": "vGPUId",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gctPOINTER",
        "name": "priorityQueueMutex[gcdMAX_PRIORITY_QUEUE_NUM]",
        "key": false,
        "val": "声明字段 (gctPOINTER)"
      },
      {
        "type": "gcsPRIORITY_QUEUE_PTR",
        "name": "priorityQueues[gcdMAX_PRIORITY_QUEUE_NUM]",
        "key": false,
        "val": "声明字段 (gcsPRIORITY_QUEUE_PTR)"
      },
      {
        "type": "gctBOOL",
        "name": "priorityDBCreated[gcdMAX_PRIORITY_QUEUE_NUM]",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gctSEMAPHORE",
        "name": "preemptSema",
        "key": false,
        "val": "声明字段 (gctSEMAPHORE)"
      },
      {
        "type": "gcePREEMPTION_MODE",
        "name": "preemptionMode",
        "key": false,
        "val": "声明字段 (gcePREEMPTION_MODE)"
      },
      {
        "type": "gctBOOL",
        "name": "killPreemptThread",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      }
    ]
  },
  "gckCOMMAND": {
    "cat": "kernel_drv",
    "name": "struct _gckCOMMAND (32VA WAIT-LINK 前端命令队列) (全49成员)",
    "loc": "packages/unify-9200O/hal/kernel/gc_hal_kernel.h:641-795",
    "role": "管理每核 2 条 4KB 非分页环形命令缓冲；通过把 WAIT 原子覆写为 LINK 唤醒 VIP FE。",
    "fields": [
      {
        "type": "gcsOBJECT",
        "name": "object",
        "key": false,
        "val": "声明字段 (gcsOBJECT)"
      },
      {
        "type": "gckKERNEL",
        "name": "kernel",
        "key": false,
        "val": "声明字段 (gckKERNEL)",
        "sub": "gckKERNEL",
        "subLbl": "▸ 展开 gckKERNEL"
      },
      {
        "type": "gckOS",
        "name": "os",
        "key": false,
        "val": "声明字段 (gckOS)"
      },
      {
        "type": "gceHW_FE_TYPE",
        "name": "feType",
        "key": true,
        "val": "★ gcvHW_FE_WAIT_LINK (0x07 WAIT + 0x08 LINK 死循环机制)"
      },
      {
        "type": "gctUINT32",
        "name": "size",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gcePIPE_SELECT",
        "name": "pipeSelect",
        "key": false,
        "val": "声明字段 (gcePIPE_SELECT)"
      },
      {
        "type": "gctBOOL",
        "name": "running",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gctBOOL",
        "name": "idle",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gctUINT64",
        "name": "commitStamp",
        "key": false,
        "val": "声明字段 (gctUINT64)"
      },
      {
        "type": "gctPOINTER",
        "name": "mutexQueue",
        "key": true,
        "val": "声明字段 (gctPOINTER)"
      },
      {
        "type": "gctPOINTER",
        "name": "mutexContext",
        "key": false,
        "val": "声明字段 (gctPOINTER)"
      },
      {
        "type": "gctPOINTER",
        "name": "mutexContextSeq",
        "key": false,
        "val": "声明字段 (gctPOINTER)"
      },
      {
        "type": "gctPOINTER",
        "name": "powerSemaphore",
        "key": false,
        "val": "声明字段 (gctPOINTER)"
      },
      {
        "type": "gcsCOMMAND_QUEUE",
        "name": "queues[gcdCOMMAND_QUEUES]",
        "key": true,
        "val": "★ 2×4KB 内核环形命令池（强制 32-bit GPU VA 供 FE 取指！）"
      },
      {
        "type": "gckVIDMEM_NODE",
        "name": "videoMem",
        "key": false,
        "val": "声明字段 (gckVIDMEM_NODE)"
      },
      {
        "type": "gctPOINTER",
        "name": "logical",
        "key": false,
        "val": "声明字段 (gctPOINTER)"
      },
      {
        "type": "gctADDRESS",
        "name": "address",
        "key": false,
        "val": "声明字段 (gctADDRESS)"
      },
      {
        "type": "gcePOOL",
        "name": "pool",
        "key": false,
        "val": "声明字段 (gcePOOL)"
      },
      {
        "type": "gctUINT32",
        "name": "offset",
        "key": true,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gctINT",
        "name": "index",
        "key": false,
        "val": "声明字段 (gctINT)"
      },
      {
        "type": "gctUINT",
        "name": "wrapCount",
        "key": false,
        "val": "声明字段 (gctUINT)"
      },
      {
        "type": "gctBOOL",
        "name": "newQueue",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gckCONTEXT",
        "name": "currContext",
        "key": false,
        "val": "声明字段 (gckCONTEXT)"
      },
      {
        "type": "gctPOINTER",
        "name": "stateMap",
        "key": false,
        "val": "声明字段 (gctPOINTER)"
      },
      {
        "type": "struct { gckVIDMEM_NODE videoMem... }",
        "name": "videoMem",
        "key": false,
        "val": "声明字段 (struct { gckVIDMEM_NODE videoMem... })"
      },
      {
        "type": "gctUINT32",
        "name": "offset",
        "key": true,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gctPOINTER",
        "name": "logical",
        "key": false,
        "val": "声明字段 (gctPOINTER)"
      },
      {
        "type": "gctADDRESS",
        "name": "address",
        "key": false,
        "val": "声明字段 (gctADDRESS)"
      },
      {
        "type": "gctUINT32",
        "name": "size",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "}",
        "name": "waitPos",
        "key": true,
        "val": "★ 上一次 WAIT 指令虚拟/逻辑位置（Commit 时原子覆写为 LINK）"
      },
      {
        "type": "gctUINT32",
        "name": "totalSemaId",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gctUINT32",
        "name": "nextSemaId",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gctUINT32",
        "name": "freeSemaId",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gctUINT32",
        "name": "semaMinThreshhold",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "struct { gctUINT32 semaId... }",
        "name": "semaId",
        "key": false,
        "val": "声明字段 (struct { gctUINT32 semaId... })"
      },
      {
        "type": "gctSIGNAL",
        "name": "signal",
        "key": false,
        "val": "声明字段 (gctSIGNAL)"
      },
      {
        "type": "}",
        "name": "pendingSema[8]",
        "key": false,
        "val": "声明字段 (})"
      },
      {
        "type": "gctUINT32",
        "name": "nextPendingPos",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gctUINT32",
        "name": "freePendingPos",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gctUINT32 *",
        "name": "semaHandleMap",
        "key": false,
        "val": "声明字段 (gctUINT32 *)"
      },
      {
        "type": "gctUINT64",
        "name": "dirtyChannel[2]",
        "key": false,
        "val": "声明字段 (gctUINT64)"
      },
      {
        "type": "gctUINT64",
        "name": "syncChannel[2]",
        "key": false,
        "val": "声明字段 (gctUINT64)"
      },
      {
        "type": "gctUINT32",
        "name": "alignment",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gctPOINTER",
        "name": "atomCommit",
        "key": false,
        "val": "声明字段 (gctPOINTER)"
      },
      {
        "type": "gctUINT32",
        "name": "kernelProcessID",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gctUINT32",
        "name": "kernelProcessAttached",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gckRECORDER",
        "name": "recorder",
        "key": false,
        "val": "声明字段 (gckRECORDER)"
      },
      {
        "type": "gckFENCE",
        "name": "fence",
        "key": true,
        "val": "声明字段 (gckFENCE)"
      },
      {
        "type": "gctBOOL",
        "name": "dummyDraw",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      }
    ]
  },
  "gckEVENT": {
    "cat": "kernel_drv",
    "name": "struct _gckEVENT (29 槽位中断事件引擎) (全24成员)",
    "loc": "packages/unify-9200O/hal/kernel/gc_hal_kernel.h:859-908",
    "role": "每核 29 个软件事件槽 (queues[0..28]) + bit[29..31] 硬件故障位；ISR 仅设位图并唤醒守护线程。",
    "fields": [
      {
        "type": "gcsOBJECT",
        "name": "object",
        "key": false,
        "val": "声明字段 (gcsOBJECT)"
      },
      {
        "type": "gckOS",
        "name": "os",
        "key": false,
        "val": "声明字段 (gckOS)"
      },
      {
        "type": "gckKERNEL",
        "name": "kernel",
        "key": true,
        "val": "声明字段 (gckKERNEL)",
        "sub": "gckKERNEL",
        "subLbl": "▸ 展开 gckKERNEL"
      },
      {
        "type": "gckCOMMAND",
        "name": "command",
        "key": false,
        "val": "声明字段 (gckCOMMAND)"
      },
      {
        "type": "gceSTATUS (*)(gckEVENT, gctBOOL, gctBOOL)",
        "name": "submitEvent",
        "key": false,
        "val": "声明字段 (gceSTATUS (*)(gckEVENT, gctBOOL, gctBOOL))"
      },
      {
        "type": "gctUINT64",
        "name": "stamp",
        "key": false,
        "val": "声明字段 (gctUINT64)"
      },
      {
        "type": "gctUINT32",
        "name": "lastCommitStamp",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gctPOINTER",
        "name": "eventQueueMutex",
        "key": false,
        "val": "声明字段 (gctPOINTER)"
      },
      {
        "type": "gcsEVENT_QUEUE",
        "name": "queues[gcdEVENT_QUEUE_COUNT]",
        "key": true,
        "val": "★ gcsEVENT_QUEUE[29]：存放 Signal / Unlock / FreeVideoMemory 等延迟事件",
        "sub": "gcsEVENT_QUEUE",
        "subLbl": "▸ 展开 gcsEVENT_QUEUE"
      },
      {
        "type": "gctINT32",
        "name": "totalQueueCount",
        "key": false,
        "val": "声明字段 (gctINT32)"
      },
      {
        "type": "gctINT32",
        "name": "freeQueueCount",
        "key": true,
        "val": "声明字段 (gctINT32)"
      },
      {
        "type": "gctUINT8",
        "name": "lastID",
        "key": false,
        "val": "声明字段 (gctUINT8)"
      },
      {
        "type": "gctPOINTER",
        "name": "pending",
        "key": true,
        "val": "★ 32-bit 原子位图：ISR isrRoutine() 读取 INTR_ACK 后设位唤醒 kthread"
      },
      {
        "type": "gcsEVENT_PTR",
        "name": "freeEventList",
        "key": false,
        "val": "声明字段 (gcsEVENT_PTR)"
      },
      {
        "type": "gctSIZE_T",
        "name": "freeEventCount",
        "key": false,
        "val": "声明字段 (gctSIZE_T)"
      },
      {
        "type": "gctPOINTER",
        "name": "freeEventMutex",
        "key": false,
        "val": "声明字段 (gctPOINTER)"
      },
      {
        "type": "gcsEVENT_QUEUE_PTR",
        "name": "queueHead",
        "key": false,
        "val": "声明字段 (gcsEVENT_QUEUE_PTR)"
      },
      {
        "type": "gcsEVENT_QUEUE_PTR",
        "name": "queueTail",
        "key": false,
        "val": "声明字段 (gcsEVENT_QUEUE_PTR)"
      },
      {
        "type": "gcsEVENT_QUEUE_PTR",
        "name": "freeList",
        "key": false,
        "val": "声明字段 (gcsEVENT_QUEUE_PTR)"
      },
      {
        "type": "gcsEVENT_QUEUE",
        "name": "repoList[gcdREPO_LIST_COUNT]",
        "key": false,
        "val": "声明字段 (gcsEVENT_QUEUE)"
      },
      {
        "type": "gctPOINTER",
        "name": "eventListMutex",
        "key": false,
        "val": "声明字段 (gctPOINTER)"
      },
      {
        "type": "gctPOINTER",
        "name": "submitTimer",
        "key": false,
        "val": "声明字段 (gctPOINTER)"
      },
      {
        "type": "gctPOINTER",
        "name": "interruptCount",
        "key": true,
        "val": "声明字段 (gctPOINTER)"
      },
      {
        "type": "gctINT",
        "name": "notifyState",
        "key": false,
        "val": "声明字段 (gctINT)"
      }
    ]
  },
  "gcsEVENT_QUEUE": {
    "cat": "kernel_drv",
    "name": "struct _gcsEVENT_QUEUE (单个中断事件槽链表) (全6成员)",
    "loc": "packages/unify-9200O/hal/kernel/gc_hal_kernel.h:821-840",
    "role": "对应 29 个硬件事件 ID 之一，挂接该次提交完成后的同步信号与回收任务。",
    "fields": [
      {
        "type": "gctUINT64",
        "name": "stamp",
        "key": true,
        "val": "时间戳，用于 GPU hang 检测与超时回收"
      },
      {
        "type": "gceKERNEL_WHERE",
        "name": "source",
        "key": true,
        "val": "声明字段 (gceKERNEL_WHERE)"
      },
      {
        "type": "gcsEVENT_PTR",
        "name": "head",
        "key": true,
        "val": "事件节点单向链表头"
      },
      {
        "type": "gcsEVENT_PTR",
        "name": "tail",
        "key": false,
        "val": "声明字段 (gcsEVENT_PTR)"
      },
      {
        "type": "gcsEVENT_QUEUE_PTR",
        "name": "next",
        "key": false,
        "val": "声明字段 (gcsEVENT_QUEUE_PTR)"
      },
      {
        "type": "gctUINT64",
        "name": "commitStamp",
        "key": false,
        "val": "声明字段 (gctUINT64)"
      }
    ]
  },
  "gckDB": {
    "cat": "kernel_drv",
    "name": "struct _gckDB (进程显存与 Signal 句柄数据库) (全16成员)",
    "loc": "packages/unify-9200O/hal/kernel/gc_hal_kernel.h:389-411",
    "role": "在 drv_release() 时即使进程 crash 也能据 PID 全量回收残留显存、映射与 Signal。",
    "fields": [
      {
        "type": "gcsDATABASE_PTR",
        "name": "db[16]",
        "key": false,
        "val": "声明字段 (gcsDATABASE_PTR)"
      },
      {
        "type": "gctPOINTER",
        "name": "dbMutex",
        "key": false,
        "val": "声明字段 (gctPOINTER)"
      },
      {
        "type": "gcsDATABASE_PTR",
        "name": "freeDatabase",
        "key": false,
        "val": "声明字段 (gcsDATABASE_PTR)"
      },
      {
        "type": "gcsDATABASE_RECORD_PTR",
        "name": "freeRecord",
        "key": false,
        "val": "声明字段 (gcsDATABASE_RECORD_PTR)"
      },
      {
        "type": "gcsDATABASE_PTR",
        "name": "lastDatabase",
        "key": true,
        "val": "声明字段 (gcsDATABASE_PTR)"
      },
      {
        "type": "gctUINT32",
        "name": "lastProcessID",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gctUINT64",
        "name": "lastIdle",
        "key": false,
        "val": "声明字段 (gctUINT64)"
      },
      {
        "type": "gctUINT64",
        "name": "idleTime",
        "key": false,
        "val": "声明字段 (gctUINT64)"
      },
      {
        "type": "gctUINT64",
        "name": "lastSlowdown",
        "key": false,
        "val": "声明字段 (gctUINT64)"
      },
      {
        "type": "gctUINT64",
        "name": "lastSlowdownIdle",
        "key": false,
        "val": "声明字段 (gctUINT64)"
      },
      {
        "type": "gctPOINTER",
        "name": "nameDatabase",
        "key": true,
        "val": "声明字段 (gctPOINTER)"
      },
      {
        "type": "gctPOINTER",
        "name": "nameDatabaseMutex",
        "key": false,
        "val": "声明字段 (gctPOINTER)"
      },
      {
        "type": "gctPOINTER",
        "name": "pointerDatabase",
        "key": false,
        "val": "声明字段 (gctPOINTER)"
      },
      {
        "type": "gcsLISTHEAD",
        "name": "videoMemList",
        "key": false,
        "val": "声明字段 (gcsLISTHEAD)"
      },
      {
        "type": "gctPOINTER",
        "name": "videoMemListMutex",
        "key": false,
        "val": "声明字段 (gctPOINTER)"
      },
      {
        "type": "gctPOINTER",
        "name": "refcnt",
        "key": false,
        "val": "声明字段 (gctPOINTER)"
      }
    ]
  },
  "gckMMU": {
    "cat": "kernel_drv",
    "name": "struct _gckMMU (40VA -> 40PA 二级 MMU 页表) (全43成员)",
    "loc": "packages/unify-9200O/hal/kernel/gc_hal_kernel_mmu.h:308-388",
    "role": "STLB PTE 用 32-bit 低位 [31:12] 存 PA[31:12]，bit[11:4] 存高 8 位 PA[39:32]！",
    "fields": [
      {
        "type": "gcsOBJECT",
        "name": "object",
        "key": false,
        "val": "声明字段 (gcsOBJECT)"
      },
      {
        "type": "gckOS",
        "name": "os",
        "key": false,
        "val": "声明字段 (gckOS)"
      },
      {
        "type": "gckHARDWARE",
        "name": "hardware",
        "key": false,
        "val": "声明字段 (gckHARDWARE)"
      },
      {
        "type": "gctPOINTER",
        "name": "pageTableMutex",
        "key": false,
        "val": "声明字段 (gctPOINTER)"
      },
      {
        "type": "gctSIZE_T",
        "name": "mtlbSize",
        "key": true,
        "val": "声明字段 (gctSIZE_T)"
      },
      {
        "type": "gckVIDMEM_NODE",
        "name": "mtlbVideoMem",
        "key": false,
        "val": "声明字段 (gckVIDMEM_NODE)"
      },
      {
        "type": "gctUINT32_PTR",
        "name": "mtlbLogical",
        "key": true,
        "val": "声明字段 (gctUINT32_PTR)"
      },
      {
        "type": "gctUINT32",
        "name": "mtlbEntries",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gctPHYS_ADDR_T",
        "name": "mtlbPhysical",
        "key": false,
        "val": "声明字段 (gctPHYS_ADDR_T)"
      },
      {
        "type": "gcePOOL",
        "name": "pool",
        "key": false,
        "val": "声明字段 (gcePOOL)"
      },
      {
        "type": "gctPOINTER",
        "name": "staticSTLB",
        "key": false,
        "val": "声明字段 (gctPOINTER)"
      },
      {
        "type": "gctBOOL",
        "name": "enabled",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gctSIZE_T",
        "name": "safePageSize",
        "key": false,
        "val": "声明字段 (gctSIZE_T)"
      },
      {
        "type": "gckVIDMEM_NODE",
        "name": "safePageVideoMem",
        "key": false,
        "val": "声明字段 (gckVIDMEM_NODE)"
      },
      {
        "type": "gctPOINTER",
        "name": "safePageLogical",
        "key": false,
        "val": "声明字段 (gctPOINTER)"
      },
      {
        "type": "gctADDRESS",
        "name": "safeAddress",
        "key": false,
        "val": "声明字段 (gctADDRESS)"
      },
      {
        "type": "gctPHYS_ADDR_T",
        "name": "safePagePhysical",
        "key": true,
        "val": "声明字段 (gctPHYS_ADDR_T)"
      },
      {
        "type": "gctUINT32",
        "name": "gpuPhysicalRangeCount",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gcsFLAT_MAPPING_RANGE",
        "name": "gpuPhysicalRanges[gcdMAX_FLAT_MAPPING_COUNT]",
        "key": false,
        "val": "声明字段 (gcsFLAT_MAPPING_RANGE)"
      },
      {
        "type": "gctUINT32",
        "name": "gpuAddressRangeCount",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gcsFLAT_MAPPING_RANGE",
        "name": "gpuAddressRanges[gcdMAX_FLAT_MAPPING_COUNT]",
        "key": false,
        "val": "声明字段 (gcsFLAT_MAPPING_RANGE)"
      },
      {
        "type": "gcsLISTHEAD",
        "name": "hardwareList",
        "key": false,
        "val": "声明字段 (gcsLISTHEAD)"
      },
      {
        "type": "struct _gckQUEUE",
        "name": "recentFreedAddresses",
        "key": false,
        "val": "声明字段 (struct _gckQUEUE)"
      },
      {
        "type": "gcsADDRESS_AREA",
        "name": "dynamicArea1M",
        "key": true,
        "val": "★ >=4GB 40-bit VA 分配窗（权重、张量、DMA-BUF 导入映射）"
      },
      {
        "type": "gcsADDRESS_AREA",
        "name": "dynamicArea4K",
        "key": true,
        "val": "声明字段 (gcsADDRESS_AREA)"
      },
      {
        "type": "gcsADDRESS_AREA",
        "name": "dynamicLowArea1M",
        "key": true,
        "val": "★ <4GB 低地址 32-bit VA 分配窗（专供命令流与 0xC0000000 扁平池）"
      },
      {
        "type": "gcsADDRESS_AREA",
        "name": "dynamicLowArea4K",
        "key": true,
        "val": "声明字段 (gcsADDRESS_AREA)"
      },
      {
        "type": "gcsADDRESS_AREA",
        "name": "secureArea",
        "key": false,
        "val": "声明字段 (gcsADDRESS_AREA)"
      },
      {
        "type": "gctBOOL",
        "name": "dynamicAreaSetuped",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gctBOOL",
        "name": "sRAMMapped",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gctADDRESS",
        "name": "contiguousBaseAddresses[gcdSYSTEM_RESERVE_COUNT]",
        "key": true,
        "val": "★ 扁平映射到 GPU VA 0xC0000000 (指向 0x180000000 128MB)"
      },
      {
        "type": "gctADDRESS",
        "name": "externalBaseAddress",
        "key": false,
        "val": "声明字段 (gctADDRESS)"
      },
      {
        "type": "gctADDRESS",
        "name": "internalBaseAddress",
        "key": false,
        "val": "声明字段 (gctADDRESS)"
      },
      {
        "type": "gctADDRESS",
        "name": "exclusiveBaseAddress",
        "key": false,
        "val": "声明字段 (gctADDRESS)"
      },
      {
        "type": "gceMMU_INIT_MODE",
        "name": "initMode",
        "key": false,
        "val": "声明字段 (gceMMU_INIT_MODE)"
      },
      {
        "type": "gctBOOL",
        "name": "pageTableOver4G",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gctBOOL",
        "name": "flatMapping",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gcePAGE_TYPE",
        "name": "flatMappingMode",
        "key": false,
        "val": "声明字段 (gcePAGE_TYPE)"
      },
      {
        "type": "gctBOOL",
        "name": "stlbAllocated[gcdMMU_STLB_16M_ENTRY_NUM]",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gctSIZE_T",
        "name": "reserveRangeSize",
        "key": false,
        "val": "声明字段 (gctSIZE_T)"
      },
      {
        "type": "gcsLISTHEAD",
        "name": "nodeList",
        "key": false,
        "val": "声明字段 (gcsLISTHEAD)"
      },
      {
        "type": "gctPOINTER",
        "name": "nodeListMutex",
        "key": false,
        "val": "声明字段 (gctPOINTER)"
      },
      {
        "type": "gctUINT32",
        "name": "descIndex",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      }
    ]
  },
  "gcsHAL_INTERFACE": {
    "cat": "uapi_vfs",
    "name": "struct _gcsHAL_INTERFACE (唯一 ioctl(30000) 全栈信封) (全73成员)",
    "loc": "packages/unify-9200O/hal/inc/shared/gc_hal_driver_shared.h:1088-1223",
    "role": "用户态 libGAL.so 与内核态 galcore.ko 唯一交互信封；靠 command 与 coreIndex 分发全功能。",
    "fields": [
      {
        "type": "gceHAL_COMMAND_CODES",
        "name": "command",
        "key": true,
        "val": "★ gceHAL_COMMAND_CODES (ALLOCATE_LINEAR / LOCK_VIDEO_MEMORY / COMMIT / USER_SIGNAL ...)"
      },
      {
        "type": "gceHARDWARE_TYPE",
        "name": "hardwareType",
        "key": true,
        "val": "声明字段 (gceHARDWARE_TYPE)"
      },
      {
        "type": "gctUINT32",
        "name": "coreIndex",
        "key": true,
        "val": "★ 目标核号：0=npu1 (0xc7000000) / 1=npu2 (0xc7800000)"
      },
      {
        "type": "gceSTATUS",
        "name": "status",
        "key": true,
        "val": "声明字段 (gceSTATUS)"
      },
      {
        "type": "gceENGINE",
        "name": "engine",
        "key": false,
        "val": "声明字段 (gceENGINE)"
      },
      {
        "type": "gctBOOL",
        "name": "ignoreTLS",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "IN gctBOOL",
        "name": "commitMutex",
        "key": false,
        "val": "声明字段 (IN gctBOOL)"
      },
      {
        "type": "union _u { gcsHAL_CHIP_INFO",
        "name": "ChipInfo",
        "key": false,
        "val": "声明字段 (union _u { gcsHAL_CHIP_INFO)"
      },
      {
        "type": "gcsHAL_VERSION",
        "name": "Version",
        "key": false,
        "val": "声明字段 (gcsHAL_VERSION)"
      },
      {
        "type": "gcsHAL_SET_TIMEOUT",
        "name": "SetTimeOut",
        "key": false,
        "val": "声明字段 (gcsHAL_SET_TIMEOUT)"
      },
      {
        "type": "gcsHAL_QUERY_VIDEO_MEMORY",
        "name": "QueryVideoMemory",
        "key": false,
        "val": "声明字段 (gcsHAL_QUERY_VIDEO_MEMORY)"
      },
      {
        "type": "gcsHAL_QUERY_CHIP_IDENTITY",
        "name": "QueryChipIdentity",
        "key": false,
        "val": "声明字段 (gcsHAL_QUERY_CHIP_IDENTITY)"
      },
      {
        "type": "gcsHAL_QUERY_CHIP_OPTIONS",
        "name": "QueryChipOptions",
        "key": false,
        "val": "声明字段 (gcsHAL_QUERY_CHIP_OPTIONS)"
      },
      {
        "type": "gcsHAL_QUERY_CHIP_FREQUENCY",
        "name": "QueryChipFrequency",
        "key": false,
        "val": "声明字段 (gcsHAL_QUERY_CHIP_FREQUENCY)"
      },
      {
        "type": "gcsHAL_ALLOCATE_NON_PAGED_MEMORY",
        "name": "AllocateNonPagedMemory",
        "key": false,
        "val": "声明字段 (gcsHAL_ALLOCATE_NON_PAGED_MEMORY)"
      },
      {
        "type": "gcsHAL_FREE_NON_PAGED_MEMORY",
        "name": "FreeNonPagedMemory",
        "key": false,
        "val": "声明字段 (gcsHAL_FREE_NON_PAGED_MEMORY)"
      },
      {
        "type": "gcsHAL_ALLOCATE_LINEAR_VIDEO_MEMORY",
        "name": "AllocateLinearVideoMemory",
        "key": false,
        "val": "声明字段 (gcsHAL_ALLOCATE_LINEAR_VIDEO_MEMORY)"
      },
      {
        "type": "gcsHAL_WRAP_USER_MEMORY",
        "name": "WrapUserMemory",
        "key": false,
        "val": "声明字段 (gcsHAL_WRAP_USER_MEMORY)"
      },
      {
        "type": "gcsHAL_RELEASE_VIDEO_MEMORY",
        "name": "ReleaseVideoMemory",
        "key": false,
        "val": "声明字段 (gcsHAL_RELEASE_VIDEO_MEMORY)"
      },
      {
        "type": "gcsHAL_LOCK_VIDEO_MEMORY",
        "name": "LockVideoMemory",
        "key": false,
        "val": "声明字段 (gcsHAL_LOCK_VIDEO_MEMORY)"
      },
      {
        "type": "gcsHAL_UNLOCK_VIDEO_MEMORY",
        "name": "UnlockVideoMemory",
        "key": false,
        "val": "声明字段 (gcsHAL_UNLOCK_VIDEO_MEMORY)"
      },
      {
        "type": "gcsHAL_BOTTOM_HALF_UNLOCK_VIDEO_MEMORY",
        "name": "BottomHalfUnlockVideoMemory",
        "key": false,
        "val": "声明字段 (gcsHAL_BOTTOM_HALF_UNLOCK_VIDEO_MEMORY)"
      },
      {
        "type": "gcsHAL_EXPORT_VIDEO_MEMORY",
        "name": "ExportVideoMemory",
        "key": false,
        "val": "声明字段 (gcsHAL_EXPORT_VIDEO_MEMORY)"
      },
      {
        "type": "gcsHAL_NAME_VIDEO_MEMORY",
        "name": "NameVideoMemory",
        "key": false,
        "val": "声明字段 (gcsHAL_NAME_VIDEO_MEMORY)"
      },
      {
        "type": "gcsHAL_IMPORT_VIDEO_MEMORY",
        "name": "ImportVideoMemory",
        "key": false,
        "val": "声明字段 (gcsHAL_IMPORT_VIDEO_MEMORY)"
      },
      {
        "type": "gcsHAL_MAP_MEMORY",
        "name": "MapMemory",
        "key": false,
        "val": "声明字段 (gcsHAL_MAP_MEMORY)"
      },
      {
        "type": "gcsHAL_UNMAP_MEMORY",
        "name": "UnmapMemory",
        "key": false,
        "val": "声明字段 (gcsHAL_UNMAP_MEMORY)"
      },
      {
        "type": "gcsHAL_CACHE",
        "name": "Cache",
        "key": false,
        "val": "声明字段 (gcsHAL_CACHE)"
      },
      {
        "type": "gcsHAL_ATTACH",
        "name": "Attach",
        "key": false,
        "val": "声明字段 (gcsHAL_ATTACH)"
      },
      {
        "type": "gcsHAL_DETACH",
        "name": "Detach",
        "key": false,
        "val": "声明字段 (gcsHAL_DETACH)"
      },
      {
        "type": "gcsHAL_EVENT_COMMIT",
        "name": "Event",
        "key": false,
        "val": "声明字段 (gcsHAL_EVENT_COMMIT)"
      },
      {
        "type": "gcsHAL_COMMIT",
        "name": "Commit",
        "key": false,
        "val": "声明字段 (gcsHAL_COMMIT)"
      },
      {
        "type": "gcsHAL_COMMIT_DONE",
        "name": "CommitDone",
        "key": false,
        "val": "声明字段 (gcsHAL_COMMIT_DONE)"
      },
      {
        "type": "gcsHAL_USER_SIGNAL",
        "name": "UserSignal",
        "key": false,
        "val": "声明字段 (gcsHAL_USER_SIGNAL)"
      },
      {
        "type": "gcsHAL_SIGNAL",
        "name": "Signal",
        "key": false,
        "val": "声明字段 (gcsHAL_SIGNAL)"
      },
      {
        "type": "gcsHAL_WRITE_DATA",
        "name": "WriteData",
        "key": false,
        "val": "声明字段 (gcsHAL_WRITE_DATA)"
      },
      {
        "type": "gcsHAL_READ_REGISTER",
        "name": "ReadRegisterData",
        "key": false,
        "val": "声明字段 (gcsHAL_READ_REGISTER)"
      },
      {
        "type": "gcsHAL_WRITE_REGISTER",
        "name": "WriteRegisterData",
        "key": false,
        "val": "声明字段 (gcsHAL_WRITE_REGISTER)"
      },
      {
        "type": "gcsHAL_APB_AXIFE_ACCESS",
        "name": "APBAXIFEAccess",
        "key": false,
        "val": "声明字段 (gcsHAL_APB_AXIFE_ACCESS)"
      },
      {
        "type": "gcsHAL_READ_REGISTER_EX",
        "name": "ReadRegisterDataEx",
        "key": false,
        "val": "声明字段 (gcsHAL_READ_REGISTER_EX)"
      },
      {
        "type": "gcsHAL_WRITE_REGISTER_EX",
        "name": "WriteRegisterDataEx",
        "key": false,
        "val": "声明字段 (gcsHAL_WRITE_REGISTER_EX)"
      },
      {
        "type": "gcsHAL_SET_POWER_MANAGEMENT",
        "name": "SetPowerManagement",
        "key": false,
        "val": "声明字段 (gcsHAL_SET_POWER_MANAGEMENT)"
      },
      {
        "type": "gcsHAL_QUERY_POWER_MANAGEMENT",
        "name": "QueryPowerManagement",
        "key": false,
        "val": "声明字段 (gcsHAL_QUERY_POWER_MANAGEMENT)"
      },
      {
        "type": "gcsHAL_CONFIG_POWER_MANAGEMENT",
        "name": "ConfigPowerManagement",
        "key": false,
        "val": "声明字段 (gcsHAL_CONFIG_POWER_MANAGEMENT)"
      },
      {
        "type": "gcsHAL_GET_BASE_ADDRESS",
        "name": "GetBaseAddress",
        "key": false,
        "val": "声明字段 (gcsHAL_GET_BASE_ADDRESS)"
      },
      {
        "type": "gcsHAL_SET_DEBUG_LEVEL_ZONE",
        "name": "DebugLevelZone",
        "key": false,
        "val": "声明字段 (gcsHAL_SET_DEBUG_LEVEL_ZONE)"
      },
      {
        "type": "gcsHAL_QUERY_CPU_FREQUENCY",
        "name": "QueryCPUFrequency",
        "key": false,
        "val": "声明字段 (gcsHAL_QUERY_CPU_FREQUENCY)"
      },
      {
        "type": "gcsHAL_DEBUG_DUMP",
        "name": "DebugDump",
        "key": false,
        "val": "声明字段 (gcsHAL_DEBUG_DUMP)"
      },
      {
        "type": "gcsHAL_TIMESTAMP",
        "name": "TimeStamp",
        "key": false,
        "val": "声明字段 (gcsHAL_TIMESTAMP)"
      },
      {
        "type": "gcsHAL_DATABASE",
        "name": "Database",
        "key": false,
        "val": "声明字段 (gcsHAL_DATABASE)"
      },
      {
        "type": "gcsHAL_GET_FRAME_INFO",
        "name": "GetFrameInfo",
        "key": false,
        "val": "声明字段 (gcsHAL_GET_FRAME_INFO)"
      },
      {
        "type": "gcsHAL_SET_FSCALE_VALUE",
        "name": "SetFscaleValue",
        "key": false,
        "val": "声明字段 (gcsHAL_SET_FSCALE_VALUE)"
      },
      {
        "type": "gcsHAL_GET_FSCALE_VALUE",
        "name": "GetFscaleValue",
        "key": false,
        "val": "声明字段 (gcsHAL_GET_FSCALE_VALUE)"
      },
      {
        "type": "gcsHAL_QUERY_RESET_TIME_STAMP",
        "name": "QueryResetTimeStamp",
        "key": false,
        "val": "声明字段 (gcsHAL_QUERY_RESET_TIME_STAMP)"
      },
      {
        "type": "gcsHAL_CREATE_NATIVE_FENCE",
        "name": "CreateNativeFence",
        "key": false,
        "val": "声明字段 (gcsHAL_CREATE_NATIVE_FENCE)"
      },
      {
        "type": "gcsHAL_WAIT_NATIVE_FENCE",
        "name": "WaitNativeFence",
        "key": false,
        "val": "声明字段 (gcsHAL_WAIT_NATIVE_FENCE)"
      },
      {
        "type": "gcsHAL_SHBUF",
        "name": "ShBuf",
        "key": false,
        "val": "声明字段 (gcsHAL_SHBUF)"
      },
      {
        "type": "gcsHAL_GET_GRAPHIC_BUFFER_FD",
        "name": "GetGraphicBufferFd",
        "key": false,
        "val": "声明字段 (gcsHAL_GET_GRAPHIC_BUFFER_FD)"
      },
      {
        "type": "gcsHAL_VIDEO_MEMORY_METADATA",
        "name": "SetVidMemMetadata",
        "key": false,
        "val": "声明字段 (gcsHAL_VIDEO_MEMORY_METADATA)"
      },
      {
        "type": "gcsHAL_GET_VIDEO_MEMORY_FD",
        "name": "GetVideoMemoryFd",
        "key": false,
        "val": "声明字段 (gcsHAL_GET_VIDEO_MEMORY_FD)"
      },
      {
        "type": "gcsHAL_DESTROY_MMU",
        "name": "DestroyMmu",
        "key": false,
        "val": "声明字段 (gcsHAL_DESTROY_MMU)"
      },
      {
        "type": "gcsHAL_WAIT_FENCE",
        "name": "WaitFence",
        "key": false,
        "val": "声明字段 (gcsHAL_WAIT_FENCE)"
      },
      {
        "type": "gcsHAL_DEVICE_MUTEX",
        "name": "DeviceMutex",
        "key": false,
        "val": "声明字段 (gcsHAL_DEVICE_MUTEX)"
      },
      {
        "type": "gcsHAL_DEC300_READ",
        "name": "DEC300Read",
        "key": false,
        "val": "声明字段 (gcsHAL_DEC300_READ)"
      },
      {
        "type": "gcsHAL_DEC300_WRITE",
        "name": "DEC300Write",
        "key": false,
        "val": "声明字段 (gcsHAL_DEC300_WRITE)"
      },
      {
        "type": "gcsHAL_DEC300_FLUSH",
        "name": "DEC300Flush",
        "key": false,
        "val": "声明字段 (gcsHAL_DEC300_FLUSH)"
      },
      {
        "type": "gcsHAL_DEC300_FLUSH_WAIT",
        "name": "DEC300FlushWait",
        "key": false,
        "val": "声明字段 (gcsHAL_DEC300_FLUSH_WAIT)"
      },
      {
        "type": "gcsHAL_SYNC_VIDEO_MEMORY",
        "name": "SyncVideoMemory",
        "key": false,
        "val": "声明字段 (gcsHAL_SYNC_VIDEO_MEMORY)"
      },
      {
        "type": "gcsHAL_STORE_CLEAR_FENCE",
        "name": "UserFence",
        "key": false,
        "val": "声明字段 (gcsHAL_STORE_CLEAR_FENCE)"
      },
      {
        "type": "}",
        "name": "u",
        "key": true,
        "val": "超大联合体 union (各命令载荷，含 AllocateLinearVideoMemory / LockVideoMemory / Commit 等)"
      },
      {
        "type": "gctUINT32",
        "name": "devIndex",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gctUINT64",
        "name": "devCtxt",
        "key": false,
        "val": "声明字段 (gctUINT64)"
      },
      {
        "type": "gceAPI",
        "name": "api",
        "key": false,
        "val": "声明字段 (gceAPI)"
      }
    ]
  },
  "gcsTLS": {
    "cat": "user_hal",
    "name": "struct _gcsTLS (每线程硬件路由局部存储 · 基数 M=线程数) (全16成员)",
    "loc": "packages/unify-9200O/hal/inc/gc_hal_base.h:288-334",
    "role": "通过 pthread_key_t gcProcessKey 维护当前线程绑定的 coreIndex / hardware / engineVX。",
    "fields": [
      {
        "type": "gceHARDWARE_TYPE",
        "name": "currentType",
        "key": true,
        "val": "声明字段 (gceHARDWARE_TYPE)"
      },
      {
        "type": "gceHARDWARE_TYPE",
        "name": "targetType",
        "key": false,
        "val": "声明字段 (gceHARDWARE_TYPE)"
      },
      {
        "type": "gctUINT32",
        "name": "currentCoreIndex",
        "key": true,
        "val": "★ gcoVX_SwitchContext() 切换此处实现双核 pthread 并发不串线！"
      },
      {
        "type": "gctUINT32",
        "name": "currentDevIndex",
        "key": true,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gcoHARDWARE",
        "name": "currentHardware",
        "key": true,
        "val": "★ 指向当前线程活跃 struct _gcoHARDWARE",
        "sub": "_gcoHARDWARE",
        "subLbl": "▸ 展开 _gcoHARDWARE"
      },
      {
        "type": "gcoHARDWARE",
        "name": "defaultHardware",
        "key": true,
        "val": "声明字段 (gcoHARDWARE)",
        "sub": "_gcoHARDWARE",
        "subLbl": "▸ 展开 _gcoHARDWARE"
      },
      {
        "type": "gcoHARDWARE",
        "name": "hardware2D",
        "key": false,
        "val": "声明字段 (gcoHARDWARE)"
      },
      {
        "type": "gco3D",
        "name": "engine3D",
        "key": false,
        "val": "声明字段 (gco3D)"
      },
      {
        "type": "gcoVX",
        "name": "engineVX",
        "key": true,
        "val": "声明字段 (gcoVX)"
      },
      {
        "type": "gctBOOL",
        "name": "copied",
        "key": true,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gctHANDLE",
        "name": "handle",
        "key": false,
        "val": "声明字段 (gctHANDLE)"
      },
      {
        "type": "gctHANDLE",
        "name": "graph",
        "key": false,
        "val": "声明字段 (gctHANDLE)"
      },
      {
        "type": "gctBOOL",
        "name": "release2DUpper",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gcsDRIVER_TLS_PTR",
        "name": "driverTLS[gcvTLS_KEY_COUNT]",
        "key": false,
        "val": "声明字段 (gcsDRIVER_TLS_PTR)"
      },
      {
        "type": "gctINT32",
        "name": "cmd_buf_size",
        "key": false,
        "val": "声明字段 (gctINT32)"
      },
      {
        "type": "gctUINT",
        "name": "priorityID",
        "key": false,
        "val": "声明字段 (gctUINT)"
      }
    ]
  },
  "gcsPLS": {
    "cat": "user_hal",
    "name": "struct _gcsPLS (进程级全局单例外壳 gcPLS · 基数 1) (全43成员)",
    "loc": "packages/unify-9200O/hal/inc/gc_hal_priv.h:221-300",
    "role": "在 libGAL _ModuleConstructor() 初始化互斥锁；首次 GetTLS 时懒创建 os & hal。",
    "fields": [
      {
        "type": "gcoOS",
        "name": "os",
        "key": true,
        "val": "指向 struct _gcoOS（持有 /dev/galcore fd）",
        "sub": "_gcoOS",
        "subLbl": "▸ 展开 _gcoOS"
      },
      {
        "type": "gcoHAL",
        "name": "hal",
        "key": true,
        "val": "指向 struct _gcoHAL（芯片能力与硬件数组）",
        "sub": "_gcoHAL",
        "subLbl": "▸ 展开 _gcoHAL"
      },
      {
        "type": "gctSIZE_T",
        "name": "internalSize",
        "key": false,
        "val": "声明字段 (gctSIZE_T)"
      },
      {
        "type": "gctUINT32",
        "name": "internalPhysName",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gctPOINTER",
        "name": "internalLogical",
        "key": false,
        "val": "声明字段 (gctPOINTER)"
      },
      {
        "type": "gctSIZE_T",
        "name": "externalSize",
        "key": false,
        "val": "声明字段 (gctSIZE_T)"
      },
      {
        "type": "gctUINT32",
        "name": "externalPhysName",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gctPOINTER",
        "name": "externalLogical",
        "key": false,
        "val": "声明字段 (gctPOINTER)"
      },
      {
        "type": "gctSIZE_T",
        "name": "contiguousSize",
        "key": false,
        "val": "声明字段 (gctSIZE_T)"
      },
      {
        "type": "gctUINT32",
        "name": "contiguousPhysName",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gctPOINTER",
        "name": "contiguousLogical",
        "key": false,
        "val": "声明字段 (gctPOINTER)"
      },
      {
        "type": "gctPOINTER",
        "name": "eglDisplayInfo",
        "key": false,
        "val": "声明字段 (gctPOINTER)"
      },
      {
        "type": "gctPOINTER",
        "name": "eglSurfaceInfo",
        "key": false,
        "val": "声明字段 (gctPOINTER)"
      },
      {
        "type": "gceSURF_FORMAT",
        "name": "eglConfigFormat",
        "key": false,
        "val": "声明字段 (gceSURF_FORMAT)"
      },
      {
        "type": "gcsATOM_PTR",
        "name": "reference",
        "key": true,
        "val": "声明字段 (gcsATOM_PTR)"
      },
      {
        "type": "gctUINT32",
        "name": "processID",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gctSIZE_T",
        "name": "threadID",
        "key": false,
        "val": "声明字段 (gctSIZE_T)"
      },
      {
        "type": "gctBOOL",
        "name": "exiting",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gctBOOL",
        "name": "bNeedSupportNP2Texture",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gctBOOL",
        "name": "bDeviceOpen",
        "key": true,
        "val": "constructor 后仍为 FALSE；首次 _OpenDevice() 成功才置 TRUE！"
      },
      {
        "type": "gctPLS_DESTRUCTOR",
        "name": "destructor[gcvAPI_COUNT]",
        "key": false,
        "val": "声明字段 (gctPLS_DESTRUCTOR)"
      },
      {
        "type": "gctPOINTER",
        "name": "accessLock",
        "key": false,
        "val": "声明字段 (gctPOINTER)"
      },
      {
        "type": "gctPOINTER",
        "name": "glFECompilerAccessLock",
        "key": false,
        "val": "声明字段 (gctPOINTER)"
      },
      {
        "type": "gctPOINTER",
        "name": "clFECompilerAccessLock",
        "key": false,
        "val": "声明字段 (gctPOINTER)"
      },
      {
        "type": "gctPOINTER",
        "name": "vxContextGlobalLock",
        "key": true,
        "val": "声明字段 (gctPOINTER)"
      },
      {
        "type": "gcePATCH_ID",
        "name": "patchID",
        "key": false,
        "val": "声明字段 (gcePATCH_ID)"
      },
      {
        "type": "gcsATOM_PTR",
        "name": "globalFenceID",
        "key": false,
        "val": "声明字段 (gcsATOM_PTR)"
      },
      {
        "type": "gctHANDLE",
        "name": "mainThread",
        "key": false,
        "val": "声明字段 (gctHANDLE)"
      },
      {
        "type": "gctBOOL",
        "name": "bMemoryProfile",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gctPOINTER",
        "name": "profileLock",
        "key": false,
        "val": "声明字段 (gctPOINTER)"
      },
      {
        "type": "gctUINT32",
        "name": "allocCount",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gctUINT64",
        "name": "allocSize",
        "key": false,
        "val": "声明字段 (gctUINT64)"
      },
      {
        "type": "gctUINT64",
        "name": "maxAllocSize",
        "key": false,
        "val": "声明字段 (gctUINT64)"
      },
      {
        "type": "gctUINT32",
        "name": "freeCount",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gctUINT64",
        "name": "freeSize",
        "key": false,
        "val": "声明字段 (gctUINT64)"
      },
      {
        "type": "gctUINT64",
        "name": "currentSize",
        "key": false,
        "val": "声明字段 (gctUINT64)"
      },
      {
        "type": "gctUINT32",
        "name": "video_allocCount",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gctUINT64",
        "name": "video_allocSize",
        "key": false,
        "val": "声明字段 (gctUINT64)"
      },
      {
        "type": "gctUINT64",
        "name": "video_maxAllocSize",
        "key": false,
        "val": "声明字段 (gctUINT64)"
      },
      {
        "type": "gctUINT32",
        "name": "video_freeCount",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gctUINT64",
        "name": "video_freeSize",
        "key": false,
        "val": "声明字段 (gctUINT64)"
      },
      {
        "type": "gctUINT64",
        "name": "video_currentSize",
        "key": false,
        "val": "声明字段 (gctUINT64)"
      },
      {
        "type": "gctBOOL",
        "name": "bIsNonD3DUMD",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      }
    ]
  },
  "_gcoOS": {
    "cat": "user_hal",
    "name": "struct _gcoOS (用户态 /dev/galcore 文件句柄封装) (全11成员)",
    "loc": "packages/unify-9200O/hal/os/linux/user/gc_hal_user_os.c:126-160",
    "role": "保存主 fd `device = open('/dev/galcore', O_RDWR)`；打开失败 5s 后直接在库内 exit(1)。",
    "fields": [
      {
        "type": "gcsOBJECT",
        "name": "object",
        "key": false,
        "val": "声明字段 (gcsOBJECT)"
      },
      {
        "type": "gctPOINTER",
        "name": "context",
        "key": false,
        "val": "声明字段 (gctPOINTER)"
      },
      {
        "type": "gcoHEAP",
        "name": "heap",
        "key": true,
        "val": "声明字段 (gcoHEAP)"
      },
      {
        "type": "gctUINT64",
        "name": "startTick",
        "key": false,
        "val": "声明字段 (gctUINT64)"
      },
      {
        "type": "gctINT32",
        "name": "oneSize",
        "key": false,
        "val": "声明字段 (gctINT32)"
      },
      {
        "type": "gctBOOL",
        "name": "oneRecording",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gcsPLATFORM",
        "name": "platform",
        "key": false,
        "val": "声明字段 (gcsPLATFORM)"
      },
      {
        "type": "int",
        "name": "device",
        "key": true,
        "val": "★ Linux fd = open(\"/dev/galcore\", O_RDWR)（constructor 之后才打开！）"
      },
      {
        "type": "int",
        "name": "devices[gcdDEVICE_COUNT]",
        "key": true,
        "val": "多设备节点的 fd 数组（本板双核共用 deviceCount=1 个 /dev/galcore）"
      },
      {
        "type": "int",
        "name": "deviceCount",
        "key": true,
        "val": "声明字段 (int)"
      },
      {
        "type": "int",
        "name": "drmDevice",
        "key": false,
        "val": "声明字段 (int)"
      }
    ]
  },
  "_gcoHAL": {
    "cat": "user_hal",
    "name": "struct _gcoHAL (用户态 HAL 芯片总控) (全21成员)",
    "loc": "packages/unify-9200O/hal/user/gc_hal_user.h:5547-5583",
    "role": "通过 gcvHAL_CHIP_INFO 查询到双核 chipIDs / coreIndexs 与内存池拓扑。",
    "fields": [
      {
        "type": "gcsOBJECT",
        "name": "object",
        "key": false,
        "val": "声明字段 (gcsOBJECT)"
      },
      {
        "type": "gctINT",
        "name": "frameDBIndex",
        "key": false,
        "val": "声明字段 (gctINT)"
      },
      {
        "type": "gcsHAL_FRAME_INFO",
        "name": "frameDB[gcdFRAME_DB]",
        "key": false,
        "val": "声明字段 (gcsHAL_FRAME_INFO)"
      },
      {
        "type": "gctUINT16",
        "name": "chipCount",
        "key": true,
        "val": "2 个 NPU 核心 (VIP9200O)"
      },
      {
        "type": "gctUINT8",
        "name": "hwTypes[gcdGLOBAL_CORE_COUNT]",
        "key": true,
        "val": "声明字段 (gctUINT8)"
      },
      {
        "type": "gctUINT8",
        "name": "chipIDs[gcdGLOBAL_CORE_COUNT]",
        "key": true,
        "val": "声明字段 (gctUINT8)"
      },
      {
        "type": "gctUINT16",
        "name": "coreIndexs[gcdGLOBAL_CORE_COUNT]",
        "key": true,
        "val": "对应 [0, 1] -> 内核 gckKERNEL[0] & gckKERNEL[1]"
      },
      {
        "type": "gctUINT8",
        "name": "hwDevIDs[gcdGLOBAL_CORE_COUNT]",
        "key": false,
        "val": "声明字段 (gctUINT8)"
      },
      {
        "type": "gctUINT32",
        "name": "globalCoreOffsets[gcvHARDWARE_NUM_TYPES]",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gcoDEVICE",
        "name": "devices",
        "key": false,
        "val": "声明字段 (gcoDEVICE)"
      },
      {
        "type": "gctUINT8",
        "name": "deviceCount",
        "key": true,
        "val": "声明字段 (gctUINT8)"
      },
      {
        "type": "gcsHARDWARE_PROFILE*",
        "name": "hardwareProfiles",
        "key": false,
        "val": "声明字段 (gcsHARDWARE_PROFILE*)"
      },
      {
        "type": "gctUINT32",
        "name": "hardwareProfileCount",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gctBOOL",
        "name": "separated2D",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gctBOOL",
        "name": "hybrid2D",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gctBOOL",
        "name": "is3DAvailable",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gctBOOL",
        "name": "isVIPAvailable",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gctBOOL",
        "name": "isGpuBenchSmoothTriangle",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gceHARDWARE_TYPE",
        "name": "defaultHwType",
        "key": false,
        "val": "声明字段 (gceHARDWARE_TYPE)"
      },
      {
        "type": "gcsSTATISTICS",
        "name": "statistics",
        "key": false,
        "val": "声明字段 (gcsSTATISTICS)"
      },
      {
        "type": "gcsUSER_DEBUG_OPTION *",
        "name": "userDebugOption",
        "key": false,
        "val": "声明字段 (gcsUSER_DEBUG_OPTION *)"
      }
    ]
  },
  "_gcoHARDWARE": {
    "cat": "user_hal",
    "name": "struct _gcoHARDWARE (硬件寄存器/命令环构造器) (全136成员)",
    "loc": "packages/unify-9200O/hal/user/arch/gc_hal_user_hardware.h:1097-1097",
    "role": "负责在用户态 2x128KB gcoBUFFER 填状态与 FE 包；libCL30 绕过此对象直发命令！",
    "fields": [
      {
        "type": "gcsOBJECT",
        "name": "object",
        "key": false,
        "val": "声明字段 (gcsOBJECT)"
      },
      {
        "type": "gctBOOL",
        "name": "threadDefault",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gctBOOL",
        "name": "robust",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gctUINT32",
        "name": "context",
        "key": true,
        "val": "内核 gckCONTEXT 硬件状态快照句柄"
      },
      {
        "type": "gctUINT32 *",
        "name": "contexts",
        "key": true,
        "val": "声明字段 (gctUINT32 *)"
      },
      {
        "type": "gctUINT32",
        "name": "maxState",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gctUINT32",
        "name": "numStates",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "struct _gcoENGINE",
        "name": "engine[gcvENGINE_GPU_ENGINE_COUNT]",
        "key": true,
        "val": "按 GPU 引擎划分的命令 buffer/queue/stallSignal"
      },
      {
        "type": "gcePIPE_SELECT",
        "name": "currentPipe",
        "key": false,
        "val": "声明字段 (gcePIPE_SELECT)"
      },
      {
        "type": "gcsSTATE_DELTA_PTR",
        "name": "delta",
        "key": false,
        "val": "声明字段 (gcsSTATE_DELTA_PTR)"
      },
      {
        "type": "gcsSTATE_DELTA_PTR *",
        "name": "deltas",
        "key": false,
        "val": "声明字段 (gcsSTATE_DELTA_PTR *)"
      },
      {
        "type": "gcsSTATE_DELTA_PTR",
        "name": "tempDelta",
        "key": false,
        "val": "声明字段 (gcsSTATE_DELTA_PTR)"
      },
      {
        "type": "gctUINT32",
        "name": "deltasCount",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gcsHARDWARE_CONFIG *",
        "name": "config",
        "key": false,
        "val": "声明字段 (gcsHARDWARE_CONFIG *)"
      },
      {
        "type": "gctBOOL",
        "name": "features[gcvFEATURE_COUNT]",
        "key": true,
        "val": "CHIP_IDENTITY + FeatureDB 查询到的 40VA/NN/TP/SP 特性位图"
      },
      {
        "type": "gcsHAL_QUERY_CHIP_OPTIONS",
        "name": "options",
        "key": true,
        "val": "声明字段 (gcsHAL_QUERY_CHIP_OPTIONS)"
      },
      {
        "type": "gctUINT32",
        "name": "sRAMSize",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gctUINT64",
        "name": "mcClk",
        "key": true,
        "val": "声明字段 (gctUINT64)"
      },
      {
        "type": "gctUINT64",
        "name": "shClk",
        "key": true,
        "val": "声明字段 (gctUINT64)"
      },
      {
        "type": "gceAPI",
        "name": "api",
        "key": false,
        "val": "声明字段 (gceAPI)"
      },
      {
        "type": "gceAPI",
        "name": "currentApi",
        "key": false,
        "val": "声明字段 (gceAPI)"
      },
      {
        "type": "gctUINT",
        "name": "unifiedConst",
        "key": false,
        "val": "声明字段 (gctUINT)"
      },
      {
        "type": "gctUINT",
        "name": "vsConstBase",
        "key": false,
        "val": "声明字段 (gctUINT)"
      },
      {
        "type": "gctUINT",
        "name": "psConstBase",
        "key": false,
        "val": "声明字段 (gctUINT)"
      },
      {
        "type": "gctUINT",
        "name": "vsConstMax",
        "key": false,
        "val": "声明字段 (gctUINT)"
      },
      {
        "type": "gctUINT",
        "name": "psConstMax",
        "key": false,
        "val": "声明字段 (gctUINT)"
      },
      {
        "type": "gctUINT",
        "name": "constMax",
        "key": false,
        "val": "声明字段 (gctUINT)"
      },
      {
        "type": "gctUINT",
        "name": "unifiedInst",
        "key": false,
        "val": "声明字段 (gctUINT)"
      },
      {
        "type": "gctUINT",
        "name": "vsInstBase",
        "key": false,
        "val": "声明字段 (gctUINT)"
      },
      {
        "type": "gctUINT",
        "name": "psInstBase",
        "key": false,
        "val": "声明字段 (gctUINT)"
      },
      {
        "type": "gctUINT",
        "name": "vsInstMax",
        "key": false,
        "val": "声明字段 (gctUINT)"
      },
      {
        "type": "gctUINT",
        "name": "psInstMax",
        "key": false,
        "val": "声明字段 (gctUINT)"
      },
      {
        "type": "gctUINT",
        "name": "instMax",
        "key": false,
        "val": "声明字段 (gctUINT)"
      },
      {
        "type": "gceMULTI_GPU_RENDERING_MODE",
        "name": "gpuRenderingMode",
        "key": false,
        "val": "声明字段 (gceMULTI_GPU_RENDERING_MODE)"
      },
      {
        "type": "gceCORE_3D_MASK",
        "name": "chipEnable",
        "key": false,
        "val": "声明字段 (gceCORE_3D_MASK)"
      },
      {
        "type": "gceMULTI_PROCESSOR_MODE",
        "name": "mpMode",
        "key": false,
        "val": "声明字段 (gceMULTI_PROCESSOR_MODE)"
      },
      {
        "type": "gctUINT",
        "name": "interGpuSemaphoreId",
        "key": false,
        "val": "声明字段 (gctUINT)"
      },
      {
        "type": "gctINT",
        "name": "needStriping",
        "key": false,
        "val": "声明字段 (gctINT)"
      },
      {
        "type": "gctBOOL",
        "name": "mixedStreams",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gctBOOL",
        "name": "bigEndian",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gctUINT32",
        "name": "specialHint",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gctINT",
        "name": "specialHintData",
        "key": false,
        "val": "声明字段 (gctINT)"
      },
      {
        "type": "struct _gcoSURF",
        "name": "tmpSurf",
        "key": false,
        "val": "声明字段 (struct _gcoSURF)"
      },
      {
        "type": "struct _gcoSURF",
        "name": "tmpRT",
        "key": false,
        "val": "声明字段 (struct _gcoSURF)"
      },
      {
        "type": "gcoSURF",
        "name": "temp2DSurf[gcdTEMP_SURFACE_NUMBER]",
        "key": false,
        "val": "声明字段 (gcoSURF)"
      },
      {
        "type": "gcsSURF_NODE",
        "name": "tempBuffer",
        "key": false,
        "val": "声明字段 (gcsSURF_NODE)"
      },
      {
        "type": "struct __gcsLOADED_KERNEL_INFO { gceFILTER_TYPE",
        "name": "type",
        "key": false,
        "val": "声明字段 (struct __gcsLOADED_KERNEL_INFO { gceFILTER_TYPE)"
      },
      {
        "type": "gctUINT8",
        "name": "kernelSize",
        "key": false,
        "val": "声明字段 (gctUINT8)"
      },
      {
        "type": "gctUINT32",
        "name": "scaleFactor",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gctUINT32",
        "name": "kernelAddress",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "}",
        "name": "loadedKernel[gcvFILTER_BLIT_KERNEL_NUM]",
        "key": false,
        "val": "声明字段 (})"
      },
      {
        "type": "gctBOOL",
        "name": "flushedColor",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gctBOOL",
        "name": "flushedDepth",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gcsHARDWARE_BLITDRAW_PTR",
        "name": "blitDraw",
        "key": false,
        "val": "声明字段 (gcsHARDWARE_BLITDRAW_PTR)"
      },
      {
        "type": "gctUINT32",
        "name": "resolveAlignmentX",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gctUINT32",
        "name": "resolveAlignmentY",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gctBOOL",
        "name": "multiPipeResolve",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gctBOOL",
        "name": "flushL2",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gctBOOL",
        "name": "flushVtxData",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gcsHARDWARE_ExeFuncs *",
        "name": "funcPtr",
        "key": false,
        "val": "声明字段 (gcsHARDWARE_ExeFuncs *)"
      },
      {
        "type": "gctBOOL",
        "name": "prevEarlyZ",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gctBOOL",
        "name": "prevHZ",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gctBOOL",
        "name": "preRADepth",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gceSTENCIL_MODE",
        "name": "prevStencilMode",
        "key": false,
        "val": "声明字段 (gceSTENCIL_MODE)"
      },
      {
        "type": "gctBOOL",
        "name": "previousPEDepth",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gceCOMPARE",
        "name": "prevDepthCompare",
        "key": false,
        "val": "声明字段 (gceCOMPARE)"
      },
      {
        "type": "gcsPROGRAM_UNIFIED_STATUS",
        "name": "prevProgramUnfiedStatus",
        "key": false,
        "val": "声明字段 (gcsPROGRAM_UNIFIED_STATUS)"
      },
      {
        "type": "gcePROGRAM_STAGE_BIT",
        "name": "prevProgramStageBits",
        "key": false,
        "val": "声明字段 (gcePROGRAM_STAGE_BIT)"
      },
      {
        "type": "gctBOOL",
        "name": "prevProgramBarrierUsed",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gctBOOL",
        "name": "prevSingleCore",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gceCACHE_MODE",
        "name": "preColorCacheMode128",
        "key": false,
        "val": "声明字段 (gceCACHE_MODE)"
      },
      {
        "type": "gceCACHE_MODE",
        "name": "preDepthCacheMode128",
        "key": false,
        "val": "声明字段 (gceCACHE_MODE)"
      },
      {
        "type": "gcsFESTATES *",
        "name": "FEStates",
        "key": false,
        "val": "声明字段 (gcsFESTATES *)"
      },
      {
        "type": "gcsPAANDSESTATES *",
        "name": "PAAndSEStates",
        "key": false,
        "val": "声明字段 (gcsPAANDSESTATES *)"
      },
      {
        "type": "gcsMSAASTATES *",
        "name": "MsaaStates",
        "key": false,
        "val": "声明字段 (gcsMSAASTATES *)"
      },
      {
        "type": "gcsSHSTATES *",
        "name": "SHStates",
        "key": false,
        "val": "声明字段 (gcsSHSTATES *)"
      },
      {
        "type": "gcsPESTATES *",
        "name": "PEStates",
        "key": false,
        "val": "声明字段 (gcsPESTATES *)"
      },
      {
        "type": "gcsMCSTATES *",
        "name": "MCStates",
        "key": false,
        "val": "声明字段 (gcsMCSTATES *)"
      },
      {
        "type": "gcsTXSTATES *",
        "name": "TXStates",
        "key": false,
        "val": "声明字段 (gcsTXSTATES *)"
      },
      {
        "type": "gcsXFBSTATES *",
        "name": "XFBStates",
        "key": false,
        "val": "声明字段 (gcsXFBSTATES *)"
      },
      {
        "type": "gcsQUERYSTATES *",
        "name": "QUERYStates",
        "key": false,
        "val": "声明字段 (gcsQUERYSTATES *)"
      },
      {
        "type": "gcsPROBESTATES *",
        "name": "PROBEStates",
        "key": false,
        "val": "声明字段 (gcsPROBESTATES *)"
      },
      {
        "type": "gcsFEDIRTY *",
        "name": "FEDirty",
        "key": false,
        "val": "声明字段 (gcsFEDIRTY *)"
      },
      {
        "type": "gcsPAANDSEDIRTY *",
        "name": "PAAndSEDirty",
        "key": false,
        "val": "声明字段 (gcsPAANDSEDIRTY *)"
      },
      {
        "type": "gcsMSAADIRTY *",
        "name": "MsaaDirty",
        "key": false,
        "val": "声明字段 (gcsMSAADIRTY *)"
      },
      {
        "type": "gcsSHDIRTY *",
        "name": "SHDirty",
        "key": false,
        "val": "声明字段 (gcsSHDIRTY *)"
      },
      {
        "type": "gcsPEDIRTY *",
        "name": "PEDirty",
        "key": false,
        "val": "声明字段 (gcsPEDIRTY *)"
      },
      {
        "type": "gcsMCDIRTY *",
        "name": "MCDirty",
        "key": false,
        "val": "声明字段 (gcsMCDIRTY *)"
      },
      {
        "type": "gcsTXDIRTY *",
        "name": "TXDirty",
        "key": false,
        "val": "声明字段 (gcsTXDIRTY *)"
      },
      {
        "type": "gcsXFBDIRTY *",
        "name": "XFBDirty",
        "key": false,
        "val": "声明字段 (gcsXFBDIRTY *)"
      },
      {
        "type": "gctUINT32 *",
        "name": "mcfeSemaBitmap",
        "key": false,
        "val": "声明字段 (gctUINT32 *)"
      },
      {
        "type": "gctUINT32",
        "name": "mcfeSemaCapacity",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gctUINT32",
        "name": "mcfeSemaFreeCount",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gctUINT32",
        "name": "currentMcfeSemaHandle",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gctBOOL",
        "name": "multiGPURenderingModeDirty",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gctBOOL",
        "name": "GPUProtecedModeDirty",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gceWHERE",
        "name": "stallSource",
        "key": false,
        "val": "声明字段 (gceWHERE)"
      },
      {
        "type": "gceWHERE",
        "name": "stallDestination",
        "key": false,
        "val": "声明字段 (gceWHERE)"
      },
      {
        "type": "gctBOOL",
        "name": "hw2DEngine",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gctBOOL",
        "name": "hw3DEngine",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gctBOOL",
        "name": "sw2DEngine",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gctBOOL",
        "name": "byteWrite",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gctBOOL",
        "name": "shadowRotAngleReg",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gctUINT32",
        "name": "rotAngleRegShadow",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gctBOOL",
        "name": "hw2D420L2Cache",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gctBOOL",
        "name": "needOffL2Cache",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gctBOOL",
        "name": "threadWalkerInPS",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gcoSURF",
        "name": "tempSurface",
        "key": false,
        "val": "声明字段 (gcoSURF)"
      },
      {
        "type": "gceSURF_ROTATION",
        "name": "srcRot",
        "key": false,
        "val": "声明字段 (gceSURF_ROTATION)"
      },
      {
        "type": "gceSURF_ROTATION",
        "name": "dstRot",
        "key": false,
        "val": "声明字段 (gceSURF_ROTATION)"
      },
      {
        "type": "gctBOOL",
        "name": "horMirror",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gctBOOL",
        "name": "verMirror",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gcsRECT",
        "name": "clipRect",
        "key": false,
        "val": "声明字段 (gcsRECT)"
      },
      {
        "type": "gctBOOL",
        "name": "srcRelated",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gctUINT32_PTR",
        "name": "hw2DCmdBuffer",
        "key": false,
        "val": "声明字段 (gctUINT32_PTR)"
      },
      {
        "type": "gctUINT32",
        "name": "hw2DCmdIndex",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gctUINT32",
        "name": "hw2DCmdSize",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gctUINT32",
        "name": "hw2DCoreIndex",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gctUINT32",
        "name": "hw2DIsMulticoreSync",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gctBOOL",
        "name": "hw2DSplitRect",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gctUINT32",
        "name": "hw2DAppendCacheFlush",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gctUINT32",
        "name": "hw2DCacheFlushAfterCompress",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gctUINT32_PTR",
        "name": "hw2DCacheFlushCmd",
        "key": false,
        "val": "声明字段 (gctUINT32_PTR)"
      },
      {
        "type": "gcoSURF",
        "name": "hw2DCacheFlushSurf",
        "key": false,
        "val": "声明字段 (gcoSURF)"
      },
      {
        "type": "gcoSURF",
        "name": "hw2DClearDummySurf",
        "key": false,
        "val": "声明字段 (gcoSURF)"
      },
      {
        "type": "gcsRECT_PTR",
        "name": "hw2DClearDestRect",
        "key": false,
        "val": "声明字段 (gcsRECT_PTR)"
      },
      {
        "type": "gctBOOL",
        "name": "hw2DCurrentRenderCompressed",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gcoSURF",
        "name": "hw2DDummySurf",
        "key": false,
        "val": "声明字段 (gcoSURF)"
      },
      {
        "type": "gctBOOL",
        "name": "hw2DDoMultiDst",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gctBOOL",
        "name": "hw2DBlockSize",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gctBOOL",
        "name": "hw2DQuad",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gcePATCH_ID",
        "name": "patchID",
        "key": false,
        "val": "声明字段 (gcePATCH_ID)"
      },
      {
        "type": "gcoFENCE",
        "name": "fence[gcvENGINE_GPU_ENGINE_COUNT]",
        "key": false,
        "val": "声明字段 (gcoFENCE)"
      },
      {
        "type": "gctBOOL",
        "name": "fenceEnabled",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gctUINT32",
        "name": "PEFenceEndianControl",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gctUINT32",
        "name": "BLTFenceEndianControl",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      }
    ]
  },
  "_gcoBUFFER": {
    "cat": "user_hal",
    "name": "struct _gcoBUFFER (2x128KB 32-bit VA 用户态命令双环) (全60成员)",
    "loc": "packages/unify-9200O/hal/user/gc_hal_user_buffer.c:200-319",
    "role": "即使开启 40VA，命令缓冲区仍强制带 32BIT_VA 标志（VIP9200O FE 只认 32-bit 地址）。",
    "fields": [
      {
        "type": "gcsOBJECT",
        "name": "object",
        "key": false,
        "val": "声明字段 (gcsOBJECT)"
      },
      {
        "type": "gcoHAL",
        "name": "hal",
        "key": false,
        "val": "声明字段 (gcoHAL)",
        "sub": "_gcoHAL",
        "subLbl": "▸ 展开 _gcoHAL"
      },
      {
        "type": "gcoHARDWARE",
        "name": "hardware",
        "key": false,
        "val": "声明字段 (gcoHARDWARE)",
        "sub": "_gcoHARDWARE",
        "subLbl": "▸ 展开 _gcoHARDWARE"
      },
      {
        "type": "gctBOOL",
        "name": "threadDefault",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gctSIZE_T",
        "name": "bytes",
        "key": false,
        "val": "声明字段 (gctSIZE_T)"
      },
      {
        "type": "gctSIZE_T",
        "name": "count",
        "key": false,
        "val": "声明字段 (gctSIZE_T)"
      },
      {
        "type": "gctSIZE_T",
        "name": "maxCount",
        "key": false,
        "val": "声明字段 (gctSIZE_T)"
      },
      {
        "type": "gcoCMDBUF",
        "name": "commandBufferList",
        "key": true,
        "val": "★ 2×128KB gcoCMDBUF 双缓冲轮换写入，ioctl COMMIT 后等待旧环中断释放"
      },
      {
        "type": "gcoCMDBUF",
        "name": "commandBufferTail",
        "key": true,
        "val": "声明字段 (gcoCMDBUF)"
      },
      {
        "type": "struct _gcsCOMMAND_INFO",
        "name": "info",
        "key": false,
        "val": "声明字段 (struct _gcsCOMMAND_INFO)"
      },
      {
        "type": "gctUINT32",
        "name": "totalReserved",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gcsHAL_COMMAND_LOCATION",
        "name": "commandLocationHead",
        "key": false,
        "val": "声明字段 (gcsHAL_COMMAND_LOCATION)"
      },
      {
        "type": "gcsHAL_COMMAND_LOCATION *",
        "name": "commandLocationTail",
        "key": false,
        "val": "声明字段 (gcsHAL_COMMAND_LOCATION *)"
      },
      {
        "type": "gcsHAL_SUBCOMMIT",
        "name": "subCommitHead",
        "key": false,
        "val": "声明字段 (gcsHAL_SUBCOMMIT)"
      },
      {
        "type": "gcsHAL_SUBCOMMIT *",
        "name": "subCommitTail",
        "key": false,
        "val": "声明字段 (gcsHAL_SUBCOMMIT *)"
      },
      {
        "type": "gcsHAL_COMMAND_LOCATION *",
        "name": "freeCommandLocations",
        "key": false,
        "val": "声明字段 (gcsHAL_COMMAND_LOCATION *)"
      },
      {
        "type": "gcsHAL_SUBCOMMIT *",
        "name": "freeSubCommits",
        "key": false,
        "val": "声明字段 (gcsHAL_SUBCOMMIT *)"
      },
      {
        "type": "gcsHAL_PATCH_LIST *",
        "name": "patchLists[gcvHAL_PATCH_TYPE_COUNT]",
        "key": false,
        "val": "声明字段 (gcsHAL_PATCH_LIST *)"
      },
      {
        "type": "gcsHAL_PATCH_LIST *",
        "name": "tempPatchLists[gcvHAL_PATCH_TYPE_COUNT]",
        "key": false,
        "val": "声明字段 (gcsHAL_PATCH_LIST *)"
      },
      {
        "type": "gcsHAL_PATCH_LIST *",
        "name": "freePatchLists[gcvHAL_PATCH_TYPE_COUNT]",
        "key": false,
        "val": "声明字段 (gcsHAL_PATCH_LIST *)"
      },
      {
        "type": "gctBOOL",
        "name": "mcfePriority",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gctUINT32",
        "name": "mcfeChannelId",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "struct _gcsTEMPCMDBUF",
        "name": "tempCMDBUF",
        "key": false,
        "val": "声明字段 (struct _gcsTEMPCMDBUF)"
      },
      {
        "type": "gctBOOL",
        "name": "tfbPaused",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gctUINT32",
        "name": "tfbResumeBytes",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gctBOOL",
        "name": "queryPaused[gcvQUERY_MAX_NUM]",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gctUINT32",
        "name": "queryResumeBytes[gcvQUERY_MAX_NUM]",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gctBOOL",
        "name": "inRerserved",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gctUINT64",
        "name": "commitStamp",
        "key": false,
        "val": "声明字段 (gctUINT64)"
      },
      {
        "type": "gctUINT32",
        "name": "mirrorCount",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gcsFENCE_LIST_PTR",
        "name": "fenceList",
        "key": false,
        "val": "声明字段 (gcsFENCE_LIST_PTR)"
      },
      {
        "type": "gctBOOL",
        "name": "captureEnabled",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gctBOOL",
        "name": "dropCommandEnabled",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gctUINT8_PTR",
        "name": "captureBuffer",
        "key": false,
        "val": "声明字段 (gctUINT8_PTR)"
      },
      {
        "type": "gctUINT32",
        "name": "captureBufferTotalSize",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gctINT32",
        "name": "captureRemainedSize",
        "key": false,
        "val": "声明字段 (gctINT32)"
      },
      {
        "type": "gctUINT32",
        "name": "captureSecCnt",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gctUINT32",
        "name": "captureSecMaxCnt",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gctUINT32_PTR",
        "name": "captureSecSize",
        "key": false,
        "val": "声明字段 (gctUINT32_PTR)"
      },
      {
        "type": "gcoCMDBUF",
        "name": "captureCmdBufferTail",
        "key": false,
        "val": "声明字段 (gcoCMDBUF)"
      },
      {
        "type": "gcoCMDBUF",
        "name": "toCommitCommandHead",
        "key": false,
        "val": "声明字段 (gcoCMDBUF)"
      },
      {
        "type": "gctUINT32",
        "name": "toCommitCommandCount",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gctUINT32",
        "name": "captureCommandOffset",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gcoCAPBUF",
        "name": "captureBufferObj",
        "key": false,
        "val": "声明字段 (gcoCAPBUF)"
      },
      {
        "type": "struct { gctUINT32 hasFence : 1... }",
        "name": "anon_blk",
        "key": false,
        "val": "声明字段 (struct { gctUINT32 hasFence : 1... })"
      },
      {
        "type": "gctUINT32",
        "name": "hasHWFence",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gctUINT32",
        "name": "hasPipe2D",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gctUINT32",
        "name": "hasPipe3D",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gctUINT32",
        "name": "hasNewMMU",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gctUINT32",
        "name": "hasHWTFB",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gctUINT32",
        "name": "hasProbe",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gctUINT32",
        "name": "hasComputeOnly",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gctUINT32",
        "name": "hasMCFE",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "}",
        "name": "hwFeature",
        "key": false,
        "val": "声明字段 (})"
      },
      {
        "type": "gctUINT32",
        "name": "broCoreMask",
        "key": false,
        "val": "声明字段 (gctUINT32)"
      },
      {
        "type": "gctBOOL",
        "name": "autoCommit",
        "key": true,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gctBOOL",
        "name": "autoSync",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gctUINT",
        "name": "priorityID",
        "key": false,
        "val": "声明字段 (gctUINT)"
      },
      {
        "type": "gctBOOL",
        "name": "topPriority",
        "key": false,
        "val": "声明字段 (gctBOOL)"
      },
      {
        "type": "gctPOINTER",
        "name": "contextLogical[gcdCONTEXT_BUFFER_COUNT]",
        "key": false,
        "val": "声明字段 (gctPOINTER)"
      }
    ]
  },
  "ta_avframe": {
    "cat": "ovx_taop",
    "name": "struct ta_avframe / ta_avframe_t (Intchains FFmpeg 1:1 强转帧) (全36成员)",
    "loc": "packages/unify-9200O/ta_op/ta_ffmpeg.h:617-617",
    "role": "commit fcc6ca6 注释掉了 phys_addr 字段，保证与 FFmpeg 4.x AVFrame 内存布局完全一致可强转。",
    "fields": [
      {
        "type": "uint8_t *",
        "name": "data[TA_AV_NUM_DATA_POINTERS]",
        "key": true,
        "val": "★ 注意 vx_common.c:476 YUV420P bug 把 data[1] 绑两次、漏传 data[2]！"
      },
      {
        "type": "int",
        "name": "linesize[TA_AV_NUM_DATA_POINTERS]",
        "key": true,
        "val": "每平面步长 stride；注意 ta_add_weighted GRAY8 误用 width*3 越界"
      },
      {
        "type": "uint8_t **",
        "name": "extended_data",
        "key": false,
        "val": "声明字段 (uint8_t **)"
      },
      {
        "type": "int",
        "name": "width",
        "key": true,
        "val": "int 成员"
      },
      {
        "type": "int",
        "name": "height",
        "key": true,
        "val": "int 成员"
      },
      {
        "type": "int",
        "name": "nb_samples",
        "key": false,
        "val": "声明字段 (int)"
      },
      {
        "type": "int",
        "name": "format",
        "key": true,
        "val": "声明字段 (int)"
      },
      {
        "type": "int",
        "name": "key_frame",
        "key": false,
        "val": "声明字段 (int)"
      },
      {
        "type": "enum TA_AVPictureType",
        "name": "pict_type",
        "key": false,
        "val": "声明字段 (enum TA_AVPictureType)"
      },
      {
        "type": "TA_AVRational",
        "name": "sample_aspect_ratio",
        "key": false,
        "val": "声明字段 (TA_AVRational)"
      },
      {
        "type": "int64_t",
        "name": "pts",
        "key": true,
        "val": "声明字段 (int64_t)"
      },
      {
        "type": "int64_t",
        "name": "pkt_pts",
        "key": false,
        "val": "声明字段 (int64_t)"
      },
      {
        "type": "int64_t",
        "name": "pkt_dts",
        "key": false,
        "val": "声明字段 (int64_t)"
      },
      {
        "type": "int",
        "name": "coded_picture_number",
        "key": false,
        "val": "声明字段 (int)"
      },
      {
        "type": "int",
        "name": "display_picture_number",
        "key": false,
        "val": "声明字段 (int)"
      },
      {
        "type": "int",
        "name": "quality",
        "key": false,
        "val": "声明字段 (int)"
      },
      {
        "type": "void *",
        "name": "opaque",
        "key": false,
        "val": "声明字段 (void *)"
      },
      {
        "type": "uint64_t",
        "name": "error[TA_AV_NUM_DATA_POINTERS]",
        "key": false,
        "val": "声明字段 (uint64_t)"
      },
      {
        "type": "int",
        "name": "repeat_pict",
        "key": false,
        "val": "声明字段 (int)"
      },
      {
        "type": "int",
        "name": "interlaced_frame",
        "key": false,
        "val": "声明字段 (int)"
      },
      {
        "type": "int",
        "name": "top_field_first",
        "key": false,
        "val": "声明字段 (int)"
      },
      {
        "type": "int",
        "name": "palette_has_changed",
        "key": false,
        "val": "声明字段 (int)"
      },
      {
        "type": "int64_t",
        "name": "reordered_opaque",
        "key": false,
        "val": "声明字段 (int64_t)"
      },
      {
        "type": "int",
        "name": "sample_rate",
        "key": false,
        "val": "声明字段 (int)"
      },
      {
        "type": "uint64_t",
        "name": "channel_layout",
        "key": false,
        "val": "声明字段 (uint64_t)"
      },
      {
        "type": "TA_AVBufferRef *",
        "name": "buf[TA_AV_NUM_DATA_POINTERS]",
        "key": false,
        "val": "声明字段 (TA_AVBufferRef *)"
      },
      {
        "type": "TA_AVBufferRef **",
        "name": "extended_buf",
        "key": false,
        "val": "声明字段 (TA_AVBufferRef **)"
      },
      {
        "type": "int",
        "name": "nb_extended_buf",
        "key": false,
        "val": "声明字段 (int)"
      },
      {
        "type": "TA_AVFrameSideData **",
        "name": "side_data",
        "key": false,
        "val": "声明字段 (TA_AVFrameSideData **)"
      },
      {
        "type": "int",
        "name": "nb_side_data",
        "key": false,
        "val": "声明字段 (int)"
      },
      {
        "type": "int",
        "name": "flags",
        "key": false,
        "val": "声明字段 (int)"
      },
      {
        "type": "enum TA_AVColorRange",
        "name": "color_range",
        "key": false,
        "val": "声明字段 (enum TA_AVColorRange)"
      },
      {
        "type": "enum TA_AVColorPrimaries",
        "name": "color_primaries",
        "key": false,
        "val": "声明字段 (enum TA_AVColorPrimaries)"
      },
      {
        "type": "enum TA_AVColorTransferCharacteristic",
        "name": "color_trc",
        "key": false,
        "val": "声明字段 (enum TA_AVColorTransferCharacteristic)"
      },
      {
        "type": "enum TA_AVColorSpace",
        "name": "colorspace",
        "key": false,
        "val": "声明字段 (enum TA_AVColorSpace)"
      },
      {
        "type": "enum TA_AVChromaLocation",
        "name": "chroma_location",
        "key": false,
        "val": "声明字段 (enum TA_AVChromaLocation)"
      }
    ]
  },
  "vx_Kernel_info": {
    "cat": "ovx_taop",
    "name": "struct vx_Kernel_info (ta_op User VXC 注册包) (全6成员)",
    "loc": "packages/unify-9200O/ta_op/vx_kernel.h:44-52",
    "role": "由 create_*_node() malloc 传入；create_drawrectangle_solid_node 每次调用泄露该结构。",
    "fields": [
      {
        "type": "char **",
        "name": "resource_name",
        "key": false,
        "val": "声明字段 (char **)"
      },
      {
        "type": "uint8_t",
        "name": "resource_num",
        "key": false,
        "val": "声明字段 (uint8_t)"
      },
      {
        "type": "vx_kernel_type_e",
        "name": "type",
        "key": false,
        "val": "声明字段 (vx_kernel_type_e)"
      },
      {
        "type": "vx_kernel_description_t **",
        "name": "kernel",
        "key": false,
        "val": "声明字段 (vx_kernel_description_t **)"
      },
      {
        "type": "uint8_t",
        "name": "kernel_index",
        "key": false,
        "val": "声明字段 (uint8_t)"
      },
      {
        "type": "uint8_t",
        "name": "init_index",
        "key": false,
        "val": "声明字段 (uint8_t)"
      }
    ]
  },
  "vsi_nn_graph": {
    "cat": "ovx_taop",
    "name": "struct _vsi_nn_graph (OVXLIB 计算图核心对象) (全38成员)",
    "loc": "packages/unify-9200O/Vivante_ML_Toolkit_OVXLIB_dev/include/vsi_nn_graph.h:77-172",
    "role": "Without-NBG 有 123 节点/225 张量；With-NBG 仅含 1 个 VSI_NN_OP_NBG 节点与 I/O 张量。",
    "fields": [
      {
        "type": "vsi_nn_context_t",
        "name": "ctx",
        "key": true,
        "val": "声明字段 (vsi_nn_context_t)"
      },
      {
        "type": "vx_graph",
        "name": "g",
        "key": true,
        "val": "底层 libOpenVX vx_graph 句柄"
      },
      {
        "type": "union { vsi_nn_tensor_t ** tensors... }",
        "name": "tensors",
        "key": false,
        "val": "声明字段 (union { vsi_nn_tensor_t ** tensors... })"
      },
      {
        "type": "vsi_nn_map_t *",
        "name": "tensor_table",
        "key": true,
        "val": "声明字段 (vsi_nn_map_t *)"
      },
      {
        "type": "}",
        "name": "field",
        "key": false,
        "val": "声明字段 (})"
      },
      {
        "type": "union { uint32_t cur_tid... }",
        "name": "cur_tid",
        "key": false,
        "val": "声明字段 (union { uint32_t cur_tid... })"
      },
      {
        "type": "uint32_t",
        "name": "tensor_num",
        "key": true,
        "val": "声明字段 (uint32_t)"
      },
      {
        "type": "}",
        "name": "field",
        "key": false,
        "val": "声明字段 (})"
      },
      {
        "type": "uint32_t",
        "name": "max_tensor_num",
        "key": false,
        "val": "声明字段 (uint32_t)"
      },
      {
        "type": "union { vsi_nn_node_t ** nodes... }",
        "name": "nodes",
        "key": false,
        "val": "声明字段 (union { vsi_nn_node_t ** nodes... })"
      },
      {
        "type": "vsi_nn_map_t *",
        "name": "node_table",
        "key": true,
        "val": "声明字段 (vsi_nn_map_t *)"
      },
      {
        "type": "}",
        "name": "field",
        "key": false,
        "val": "声明字段 (})"
      },
      {
        "type": "union { uint32_t cur_nid... }",
        "name": "cur_nid",
        "key": false,
        "val": "声明字段 (union { uint32_t cur_nid... })"
      },
      {
        "type": "uint32_t",
        "name": "node_num",
        "key": true,
        "val": "Without-NBG: 123 vs With-NBG: 1"
      },
      {
        "type": "}",
        "name": "field",
        "key": false,
        "val": "声明字段 (})"
      },
      {
        "type": "uint32_t",
        "name": "max_node_num",
        "key": false,
        "val": "声明字段 (uint32_t)"
      },
      {
        "type": "uint32_t",
        "name": "max_node_io",
        "key": false,
        "val": "声明字段 (uint32_t)"
      },
      {
        "type": "struct { vsi_nn_tensor_id_t * tensors... }",
        "name": "tensors",
        "key": false,
        "val": "声明字段 (struct { vsi_nn_tensor_id_t * tensors... })"
      },
      {
        "type": "uint32_t",
        "name": "num",
        "key": false,
        "val": "声明字段 (uint32_t)"
      },
      {
        "type": "}",
        "name": "input",
        "key": true,
        "val": "声明字段 (})"
      },
      {
        "type": "struct { vsi_nn_tensor_id_t * tensors... }",
        "name": "tensors",
        "key": false,
        "val": "声明字段 (struct { vsi_nn_tensor_id_t * tensors... })"
      },
      {
        "type": "uint32_t",
        "name": "num",
        "key": false,
        "val": "声明字段 (uint32_t)"
      },
      {
        "type": "}",
        "name": "output",
        "key": true,
        "val": "声明字段 (})"
      },
      {
        "type": "void*",
        "name": "rnn_wksp",
        "key": false,
        "val": "声明字段 (void*)"
      },
      {
        "type": "vsi_nn_handle_manager_t",
        "name": "handle_manager",
        "key": false,
        "val": "声明字段 (vsi_nn_handle_manager_t)"
      },
      {
        "type": "struct { uint32_t major... }",
        "name": "major",
        "key": false,
        "val": "声明字段 (struct { uint32_t major... })"
      },
      {
        "type": "uint32_t",
        "name": "minor",
        "key": false,
        "val": "声明字段 (uint32_t)"
      },
      {
        "type": "uint32_t",
        "name": "patch",
        "key": false,
        "val": "声明字段 (uint32_t)"
      },
      {
        "type": "}",
        "name": "version",
        "key": false,
        "val": "声明字段 (})"
      },
      {
        "type": "struct { vsi_bool exists... }",
        "name": "exists",
        "key": false,
        "val": "声明字段 (struct { vsi_bool exists... })"
      },
      {
        "type": "union { int64_t value... }",
        "name": "value",
        "key": false,
        "val": "声明字段 (union { int64_t value... })"
      },
      {
        "type": "uint8_t",
        "name": "_bytes[64]",
        "key": false,
        "val": "声明字段 (uint8_t)"
      },
      {
        "type": "}",
        "name": "field",
        "key": false,
        "val": "声明字段 (})"
      },
      {
        "type": "int32_t",
        "name": "length",
        "key": false,
        "val": "声明字段 (int32_t)"
      },
      {
        "type": "void*",
        "name": "write_address",
        "key": false,
        "val": "声明字段 (void*)"
      },
      {
        "type": "vsi_nn_tensor_t*",
        "name": "tensor",
        "key": false,
        "val": "声明字段 (vsi_nn_tensor_t*)"
      },
      {
        "type": "}",
        "name": "complete_signal",
        "key": false,
        "val": "声明字段 (})"
      },
      {
        "type": "vsi_bool",
        "name": "isAllowFastMode",
        "key": false,
        "val": "声明字段 (vsi_bool)"
      }
    ]
  },
  "vsi_nn_op_proc": {
    "cat": "ovx_taop",
    "name": "struct _vsi_nn_op_proc (203 个标准算子 6 钩子表) (全8成员)",
    "loc": "packages/unify-9200O/Vivante_ML_Toolkit_OVXLIB_dev/include/vsi_nn_ops.h:119-129",
    "role": "vsi_nn_AddNode/SetupGraph 据 op 类型查找该虚表依次调用 setup -> optimize -> compute。",
    "fields": [
      {
        "type": "vsi_nn_op_init_t",
        "name": "init",
        "key": true,
        "val": "声明字段 (vsi_nn_op_init_t)"
      },
      {
        "type": "vsi_nn_op_compute_t",
        "name": "compute",
        "key": true,
        "val": "★ VSI_NN_OP_NBG 在 compute() 内调 vxImportKernelFromURL 加载 .nb"
      },
      {
        "type": "vsi_nn_op_deinit_t",
        "name": "deinit",
        "key": true,
        "val": "声明字段 (vsi_nn_op_deinit_t)"
      },
      {
        "type": "vsi_nn_op_check_t",
        "name": "check",
        "key": true,
        "val": "声明字段 (vsi_nn_op_check_t)"
      },
      {
        "type": "vsi_nn_op_setup_t",
        "name": "setup",
        "key": true,
        "val": "声明字段 (vsi_nn_op_setup_t)"
      },
      {
        "type": "vsi_nn_op_optimize_t",
        "name": "optimize",
        "key": true,
        "val": "声明字段 (vsi_nn_op_optimize_t)"
      },
      {
        "type": "uint32_t",
        "name": "input_num",
        "key": true,
        "val": "声明字段 (uint32_t)"
      },
      {
        "type": "uint32_t",
        "name": "output_num",
        "key": true,
        "val": "声明字段 (uint32_t)"
      }
    ]
  },
  "gcsALLOCATOR": {
    "cat": "kernel_drv",
    "name": "struct _gcsALLOCATOR (五大内存分配器抽象 · gckALLOCATOR)",
    "loc": "hal/os/linux/kernel/gc_hal_kernel_allocator.h:350-376 & gc_hal_kernel_allocator.c:117-153",
    "role": "gckOS_ImportAllocators() 为 gfp / user / dmabuf / dma / reserved-mem 五大后端各建一个实例，通过 list_head link 挂入 Os->allocatorList，并共用 anon_inode_getfd(\"[galcore]\") 返回的 anon_file 执行 vm_mmap。",
    "fields": [
      {
        "type": "gckOS",
        "name": "os",
        "key": true,
        "val": "指向宿主 _gckOS 单例 (含 allocatorList 与 mdlHead)"
      },
      {
        "type": "gctSTRING",
        "name": "name",
        "key": true,
        "val": "\"gfp\" | \"user\" | \"dmabuf\" | \"dma\" | \"reserved-mem\""
      },
      {
        "type": "gcsALLOCATOR_OPERATIONS *",
        "name": "ops",
        "key": true,
        "val": "Alloc/Free/MmapUser/Attach 函数表 (各自实现 vm_mmap/物理页分配)"
      },
      {
        "type": "gctUINT32",
        "name": "capability",
        "key": false,
        "val": "支持的内存域位掩码 (gcvALLOC_FLAG_CONTIGUOUS / DMABUF / 4G 等)"
      },
      {
        "type": "gcsDEBUGFS_DIR",
        "name": "debugfsDir",
        "key": false,
        "val": "挂于 /sys/kernel/debug/gc/allocators/ 下的调试节点"
      },
      {
        "type": "void *",
        "name": "privateData",
        "key": false,
        "val": "各分配器私有池状态 (如 reserved_mem 物理区段、dma pool)"
      },
      {
        "type": "void (*)(struct _gcsALLOCATOR *)",
        "name": "destructor",
        "key": false,
        "val": "rmmod 时 gckOS_FreeAllocators() 回调释放资源"
      },
      {
        "type": "struct list_head",
        "name": "link",
        "key": true,
        "sub": "list_head",
        "subLbl": "▸ 展开 struct list_head",
        "val": "★ 串入 &Os->allocatorList 双向链表的嵌入式节点 (L151 list_add_tail)"
      },
      {
        "type": "struct file *",
        "name": "anon_file",
        "key": true,
        "sub": "file",
        "subLbl": "▸ 展开 struct file",
        "val": "★ gc_hal_kernel_allocator.c:127 anon_inode_getfd(\"[galcore]\") 共享匿名文件，供 dma/gfp 做 vm_mmap！"
      }
    ]
  },
  "gcsALLOCATOR_DESC": {
    "cat": "kernel_drv",
    "name": "struct _gcsALLOCATOR_DESC (allocatorArray[5] 描述符)",
    "loc": "hal/os/linux/kernel/gc_hal_kernel_allocator.h:378-385 & allocator_array.h:78-95",
    "role": "编译期固定表 allocatorArray[]，按顺序登记 5 类分配器的名称与构造函数。",
    "fields": [
      {
        "type": "char *",
        "name": "name",
        "key": true,
        "val": "allocator 名字字符串 (\"gfp\" / \"user\" / \"dmabuf\" / \"dma\" / \"reserved-mem\")"
      },
      {
        "type": "gceSTATUS (*)(gckOS, gcsDEBUGFS_DIR *, gckALLOCATOR *)",
        "name": "construct",
        "key": true,
        "val": "_GFPAlloctorInit / _UserMemoryAlloctorInit / _DmabufAlloctorInit / _DmaAlloctorInit / _ReservedMemoryAllocatorInit"
      }
    ]
  },
  "LINUX_MDL": {
    "cat": "kernel_drv",
    "name": "struct _LINUX_MDL (Linux 显存页描述符 · Memory Descriptor List)",
    "loc": "hal/os/linux/kernel/gc_hal_kernel_os.h:75-128",
    "role": "galcore 内核态每次分配显存或导入 dma-buf 建出的核心页块描述体，串联物理页/DMA 地址、进程 VMA 映射链表 (mapsHead) 与宿主分配器。",
    "fields": [
      {
        "type": "gckOS",
        "name": "os",
        "key": false,
        "val": "所属 _gckOS"
      },
      {
        "type": "atomic_t",
        "name": "refs",
        "key": true,
        "val": "显存块引用计数 (锁页/解映射计数；注意 gcsALLOCATOR 自身无 kref)"
      },
      {
        "type": "char *",
        "name": "addr",
        "key": false,
        "val": "内核虚拟地址 (vmap/kmalloc)"
      },
      {
        "type": "size_t",
        "name": "bytes",
        "key": true,
        "val": "分配字节长度"
      },
      {
        "type": "size_t",
        "name": "numPages",
        "key": true,
        "val": "页数 (vm_mmap 时按 Mdl->numPages * PAGE_SIZE 映射)"
      },
      {
        "type": "gctBOOL",
        "name": "contiguous",
        "key": true,
        "val": "是否物理连续 (true=0x180000000 保留池/CMA, false=gfp/scatter)"
      },
      {
        "type": "dma_addr_t",
        "name": "dmaHandle",
        "key": false,
        "val": "DMA 总线物理首址"
      },
      {
        "type": "gctBOOL",
        "name": "cacheable",
        "key": true,
        "val": "CPU Cache 属性"
      },
      {
        "type": "struct page **",
        "name": "pages",
        "key": false,
        "val": "非连续分散物理页指针数组"
      },
      {
        "type": "struct mutex",
        "name": "mapsMutex",
        "key": false,
        "sub": "mutex",
        "subLbl": "▸ 展开 struct mutex",
        "val": "保护多进程 mmap 记录链表 mapsHead"
      },
      {
        "type": "struct list_head",
        "name": "mapsHead",
        "key": true,
        "sub": "list_head",
        "subLbl": "▸ 展开 struct list_head",
        "val": "挂接各进程 vmaAddr 映射记录 (_LINUX_MDL_MAP)"
      },
      {
        "type": "void *",
        "name": "allocator",
        "key": true,
        "sub": "gcsALLOCATOR",
        "subLbl": "▸ 展开 gcsALLOCATOR",
        "val": "★ 指向实际执行分配的 gcsALLOCATOR 节点"
      },
      {
        "type": "struct list_head",
        "name": "link",
        "key": true,
        "sub": "list_head",
        "subLbl": "▸ 展开 struct list_head",
        "val": "串入 &Os->mdlHead 全局 MDL 链表"
      },
      {
        "type": "gceVIDMEM_TYPE",
        "name": "type",
        "key": false,
        "val": "COMMAND / VERTEX / TEXTURE / NN / SHADER 等显存用途分类"
      }
    ]
  }
};
