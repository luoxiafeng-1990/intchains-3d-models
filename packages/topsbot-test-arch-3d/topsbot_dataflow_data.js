/* ============================================================================
 * topsbot_dataflow_data.js — M17 Tier-0 DataflowRoleTopology3D Data
 * 100% Grounded in on-disk implemented files:
 *   - components/test_cases/common/{PluginFactory.cpp,GlobalCliOptions.cpp}
 *   - components/Makefile.am (qa_cases + webui_server dual targets + check-sysroot)
 *   - components/test_cases/ros2/{Ros2Plugin,Ros2Suite,CaseRunner,JudgeRegistry,ReportWriter,Ros2Types}.{hpp,cpp}
 *   - qa_ros2/CMakeLists.txt + src/{qa_media_pub,qa_topic_probe}.cpp
 *   - qa_ros2/scripts/{qa_webviz_probe.py,qa_srv_param_probe.py,qa_lerobot_env.py,generate_atomic_cases.py,atomic_cases_ext.py}
 *   - qa_ros2/cases/ (12 retained modules, 175 atomic JSONs + 12 exempt/skipped modules)
 * ============================================================================ */
window.DATAFLOW_TOPOLOGY_DATA = {
  nodeInfo: {
    src_video: {
      title: '固定视频/图像/点云资产 (topsbot_test 资产库)',
      role: 'ExternalSource · 框架边界外确定性激励源',
      file: 'qa_ros2/src/qa_media_pub.cpp:397-567 · CMakeLists.txt:33',
      desc: '位于 components / SUT 进程边界之外的固定 MP4/JPG/PCD 输入集；由 qa_media_pub 将固定测试素材转为 ROS2 Topic 或按文件直接喂入 AI/CV/PointCloud 节点，消除真机硬件随机波动。',
      bullets: [
        'mode:=video / image_dir / pcd / synthetic / empty_scene',
        'topsbot_yolo 使用固定视频 + 空场心跳素材（不卡算法 mAP）',
        'topsbot_centerpoint 使用固定 .pcd 点云验证 >= 2Hz 处理输出'
      ]
    },
    src_usb30: {
      title: '30fps UVC 摄像头 (/dev/video0)',
      role: 'ExternalSource · 实机采集输入 (topsbot_usb_cam)',
      file: 'qa_ros2/cases/topsbot_usb_cam/ (25 原子用例 JSON)',
      desc: 'Dec-8 会审拍板采购的新款 30fps USB 摄像头，覆盖 YUYV/MJPEG/MMAP 与分辨率切换；在 topsbot_usb_cam 与 topsbot_webviz 联合压测中配合 30fps 预览门禁校验。',
      bullets: [
        'topsbot_usb_cam 扩展为 25 条原子用例（含 USBCAM-RAW-YUYV / SW-YUYV2RGB / IO-MMAP）',
        '单用例聚焦单个参数/IO/分辨率，彻底拆分多任务融合用例',
        '端到端 FPS 以 WebViz :9090 实收为准（禁 ros2 topic hz 伪低帧率）'
      ]
    },
    src_cases: {
      title: '175 条原子用例 JSON 资产池 (12 模块)',
      role: 'ExternalSource · 单功能单行规范用例库',
      file: 'qa_ros2/cases/<module>/*.json · generate_atomic_cases.py + atomic_cases_ext.py',
      desc: '由模板引擎生成的 175 份自包含 v2 JSON 规约，严格遵循“一个功能 = 一个测试 Case”：显式拆分 publisher / launch / subscriber / criterion / judge_strategies。',
      bullets: [
        'yolo(30) · keypoints(28) · usb_cam(25) · cv(19) · webviz(19)',
        'codec(10) · mobilenet_cls(10) · segformer(10) · centerpoint(8) · ppocr(8) · ai_infer(6) · lerobot(2)',
        '另含 cases/exempt/skipped_modules.json 明确隔离 12 个会审豁免/裁撤包'
      ]
    },
    conn_plugin: {
      title: 'PluginFactory #14 + CLI11 (Ros2Plugin)',
      role: 'Connector · 双目标入口路由 (qa_cases + webui_server)',
      file: 'components/test_cases/common/PluginFactory.cpp:25,85 · Ros2Plugin.cpp:33-100',
      desc: '对齐 components 现行 UTILITY 插件注册协议，挂载在 SysPlugin 之后；遵守 GlobalCliOptions 约定不注册 --json，改用 --report/-r、--junit、--html-report 与 --module 单包增量回归。',
      bullets: [
        'GlobalCliOptions.cpp:71 全局独占 --json，Ros2Plugin 注册 --json 会运行时冲突',
        'Makefile.am:131,180 同时编入 qa_cases 与 webui_server（check-sysroot 零 ROS 依赖）',
        'Thin Adapter：参数收齐后立即委派 Ros2Suite::run()，不含业务逻辑'
      ]
    },
    worker_suite: {
      title: 'Ros2Suite (发现 / 过滤 / 批量调度)',
      role: 'Worker · 对齐 SysSuite 发现与退出契约',
      file: 'components/test_cases/ros2/Ros2Suite.cpp:76-349',
      desc: '递归扫描 JSON 用例树，通过 normalizeModuleName 别名归一，严格隔离 Dec-8 豁免模块；逐条驱动 CaseRunner，汇总 SuiteSummary 并按阈值打印标准 Result: PASSED/FAILED。',
      bullets: [
        'retainedModules() 锁定 12 保留模块；exemptModules() 显式打印跳过理由',
        '支持 --module topsbot_webviz 单包补丁触发与 --suite rc1/smoke/perf 分类跑批',
        '调 registerBuiltinJudges() 显式装配 JudgeRegistry（防 --as-needed 裁剪）'
      ]
    },
    pool_cases: {
      title: '原子用例执行池 Queue [1×5]',
      role: 'QueuePool · 175 条 Atomic Case 调度窗口',
      file: 'components/test_cases/ros2/CaseRunner.cpp:857-1161',
      desc: '按模块与 suite 排序出队的 CaseRunner 执行槽位；每个原子 JSON 在独立 workdir 跑完整 T0→T5 生命周期，单条结果落盘 CheckRow[] 与 SystemPeak。',
      bullets: [
        '每条用例独立 fork 最多 3 个子进程（pub / launch / sub）',
        '子进程组 setpgid(0, 0) 绑定，异常秒退 <1s 即判 kExitSetup(2)',
        '支持 PASS / FAIL / XFAIL（负例，如 SegFormer 720p 枚举拒收）'
      ]
    },
    worker_runner: {
      title: 'CaseRunner (POSIX PGID 编排引擎)',
      role: 'Worker · 零 rclcpp 跨仓隔离执行器',
      file: 'components/test_cases/ros2/CaseRunner.cpp:228-629',
      desc: '使用 POSIX fork/execvp/setpgid/killpg 拉起 ROS2 与 Python 探针；修复了 feat-ros2 L261/281 非 string 参数静默丢失（jsonScalarToString）及 L328 漏传 QoS/msg_type 的缺陷。',
      bullets: [
        'T2 Pub → T3 Launch → T4 Probe 起序；T5 Sub → Launch → Pub 严格逆序 killpg',
        '直接复用 perf::SystemSnapshotCollector 采集 CPU/Mem 与 EA65xx NPU busy/freq',
        'log4cplus::Logger("qa_cases.ros2") 对齐框架日志静默门控'
      ]
    },
    conn_probes: {
      title: '4 类正交协议探针适配器 (qa_ros2)',
      role: 'Connector · 只测量不判定 (QA_MEASURE_V2)',
      file: 'qa_ros2/src/qa_topic_probe.cpp · scripts/{qa_webviz_probe,qa_srv_param_probe,qa_lerobot_env}.py',
      desc: '位于 qa_ros2 包内（允许链接 rclcpp 与 tb_*_msgs），负责将异构 ROS2 IDL、WebSocket :9090 Protobuf、Service/Param 状态与 Python 环境检查统一转为结构化 JSON 块。',
      bullets: [
        'qa_topic_probe: 9 种 IDL 消息 + QoS 透传 + NV12 黑边 + FNV-1a 防死图哈希',
        'qa_webviz_probe.py: 直连 ws://127.0.0.1:9090 解码 WebFrameMessage proto3',
        'qa_srv_param_probe.py: 启停服务与动态调参；qa_lerobot_env.py: 0-ROS 环境检查'
      ]
    },
    worker_sut: {
      title: 'SUT 被测包集群 (12 保留模块)',
      role: 'Worker · /opt/tbros/humble 运行态',
      file: '/opt/tbros/humble/share/* (12 Retained ROS2 + Python Packages)',
      desc: '实际被测试的 TopsBot 功能节点：usb_cam / cv / codec / yolo(Pose) / mobilenet / segformer / ppocr / keypoints / centerpoint / ai_infer / webviz 与 lerobot_tools。',
      bullets: [
        'topsbot_yolo 替代已裁撤旧包 topsbot_yolo_det（17 关键点 Pose + 空场心跳）',
        'topsbot_segformer 720p tb_img_profile 枚举拒收走 expect_result=FAIL',
        'topsbot_ppocr 平均帧率阈值会审下调为 >= 1.0 Hz'
      ]
    },
    ext_hub: {
      title: 'JudgeRegistry (11 策略) + ReportWriter',
      role: 'Comparator / Sink · 显式策略判定与三态落盘',
      file: 'components/test_cases/ros2/JudgeRegistry.cpp:918-931 · ReportWriter.cpp',
      desc: '对齐 OpencvOpRegistry 注册模式，通过 11 个 IJudgeStrategy 实现多维度核查，累加 SystemPeak 后输出 summary.json、JUnit XML 与交互式 HTML 报告。',
      bullets: [
        'topic_msg · pose_contract · webviz_fps · ocr_rate · segmentation',
        'classification · pointcloud · service_param · python_env · artifact · system_peak',
        '未知策略名强制产出 FAIL CheckRow，杜绝静默跳过'
      ]
    },
    bypass_exempt: {
      title: 'Dec-8 豁免拦截笼 (12 裁撤/免测模块)',
      role: 'Special Case · 0 Execution · noop_empty',
      file: 'Ros2Suite.cpp:94-109 · cases/exempt/skipped_modules.json',
      desc: '根据 Dec-8 会审决议与评论批注，将 3D 深度相机/雷达/IMU/ASR/手势UI/FastDDS/Gazebo/SO-101/Benchmark/Motor/ModelZoo/GestureCtrl 锁定于豁免清单，自动化套不建 JSON 也不拉起进程。',
      bullets: [
        'Ros2Suite --list 明确列出跳过原因，防止漏测误解',
        'zero-worker bypass：不占用开发板硬件或超时等待不存在外设'
      ]
    },
    bypass_lerobot: {
      title: 'LeRobot Env 旁路通道 (0-ROS / 无机械臂)',
      role: 'Special Case · 0 Worker(ros2) · 直接 py_compile/import',
      file: 'qa_ros2/scripts/qa_lerobot_env.py:16-95 · LEROBOT-01/02',
      desc: 'Dec-8 降级决议：因无真机 SO-101 机械臂接入，topsbot_lerobot (2 条用例) 跳过 ros2 launch 与 DDS 通信，仅校验 Python 依赖导入与 CLI 入口存活。',
      bullets: [
        'LEROBOT-01: torch/lerobot/cv2/numpy/yaml 模块导入校验',
        'LEROBOT-02: lerobot-find-port / teleoperate / record / replay CLI 检查'
      ]
    },
    sink_json: {
      title: 'summary.json / JUnit XML / HTML Report',
      role: 'Sink · CI 与发版门禁产物',
      file: 'components/test_cases/ros2/ReportWriter.cpp:1-217',
      desc: '记录每条 CaseResultRecord（Checks、QA_MEASURE_V2 测量值、SystemPeak CPU/Mem/NPU 与实际/期望对照）及 12 模块总过率，供 qa_cases 与发版流水线消费。',
      bullets: [
        '不依赖 GlobalCliOptions --json，统一由 --report/-r 控制',
        'SuiteSummary::allPassed() 要求 failed == 0 && setup_errors == 0'
      ]
    },
    plane_ctrl: {
      title: '控制面 Control Plane (零 rclcpp 跨仓编排)',
      role: 'Domain Split · components 进程与配置域',
      file: 'CaseRunner.cpp:228-629 · Ros2Types.hpp:89-110',
      desc: '上方蓝色域运行于纯 POSIX/C++17 环境：负责 CLI 解析、jsonScalarToString 参数转换、独立 PGID 管理、SystemSnapshotCollector sysfs 采样与 JudgeRegistry 判定。',
      bullets: [
        'check-sysroot 确保零 rclcpp/rmw 动态库污染 webui_server',
        '严禁把大像素/点云拉入 qa_cases 进程内存对比'
      ]
    },
    plane_data: {
      title: '数据面 Data Plane (FastDDS SHM / DMABUF / WS)',
      role: 'Domain Split · /dev/shm 零拷贝与 :9090 帧流',
      file: 'qa_media_pub.cpp · qa_topic_probe.cpp · qa_webviz_probe.py',
      desc: '下方绿色域在 ROS2 Humble 节点与探针间传递帧/张量/Protobuf 流；核心链走 FastDDS SHM / DMABUF 零拷贝物理段，避免 CPU 重复 memcpy。',
      bullets: [
        '对比危害：用 ros2 topic hz 测大图会触发全量反序列化拷贝导致假低 FPS',
        'WebViz :9090 Protobuf 与 /tbmem_img SHM 各走专属零侵入通道'
      ]
    },
    lock_pgid: {
      title: 'PGID 隔离与逆序清理门 (setpgid / killpg)',
      role: 'Synchronization · 生命周期顺序锁门控',
      file: 'components/test_cases/ros2/CaseRunner.cpp:566-629',
      desc: '每个子进程 fork 后父子双端立即执行 setpgid(pid, pid)，消除竞态；结束或异常退出严格按 Sub → Launch → Pub 逆序发 SIGTERM/SIGKILL 清理整棵 ros2 launch 派生树。',
      bullets: [
        '防孤儿节点残留在下次用例继续发 /tbmem_img',
        '启动后 1s 内意外退出立即触发 setup 失败快速回收'
      ]
    },
    st_disc: {
      title: 'DISCOVERED (扫描过滤态)',
      role: 'State · Owner: Ros2Suite',
      file: 'components/test_cases/ros2/Ros2Suite.cpp:131-230',
      desc: '从 --case-dir 加载 175 条保留模块 JSON，按 module_filter / suite_filter / tag_filter 筛选入队，同时剥离 12 个豁免模块。',
      bullets: ['单功能单文件一一映射，无融合大 Case']
    },
    st_spawn: {
      title: 'SPAWNING_PGID (三进程异步拉起态)',
      role: 'State · Owner: CaseRunner',
      file: 'components/test_cases/ros2/CaseRunner.cpp:549-641',
      desc: '按 Pub -> startup_delay -> SUT Launch -> Probe 顺序创建 3 个独立 PGID 进程组，并发校验秒退状态。',
      bullets: ['未启用某角色（如 LeRobot 无 Pub）自动跳过该组 spawn']
    },
    st_meas: {
      title: 'MEASURING (探针采样 + NPU 监控态)',
      role: 'State · Owner: CaseRunner::watch()',
      file: 'components/test_cases/ros2/CaseRunner.cpp:657-792',
      desc: '轮询探针与 SUT 退出事件并周期触发 SystemSnapshotCollector，记录 CPU、内存及 EA65xx VIPLite NPU 负载峰值。',
      bullets: ['读取探针 stdout 最后一段 QA_MEASURE_BEGIN/END JSON']
    },
    st_judge: {
      title: 'JUDGING (多策略显式裁决态)',
      role: 'State · Owner: JudgeRegistry',
      file: 'components/test_cases/ros2/JudgeRegistry.cpp:903-931',
      desc: '按 judge_strategies 列表实例化对应策略对象，产出 CheckRow[] 并对照 expect_result (PASS 或 FAIL/XFAIL)。',
      bullets: ['XFAIL 用于验证 SegFormer 720p 拒收等合法失败预期']
    },
    st_fault: {
      title: 'FAULT_KILLPG (逆序回收归零态)',
      role: 'State · Owner: CaseRunner (~CaseRunner / stopChild)',
      file: 'components/test_cases/ros2/CaseRunner.cpp:610-629',
      desc: '无论正常结束、断言失败还是 launch <1s 秒退（kExitSetup=2），均强制按 Sub → Launch → Pub 逆序 killpg 彻底回收所有残留进程。',
      bullets: ['杜绝僵尸进程污染下一条用例']
    }
  },

  matrices: [
    {
      id: 'runner_mode',
      title: '运行调度模式 (DualRepo 视图下切换)',
      mode: 'single',
      showWhenGraphs: ['DualRepoDecouple'],
      defaultSelected: 'suite_all',
      options: [
        { id: 'suite_all', label: '全量 Suite (12模块·175条)', pillClass: 'pill-driver' },
        { id: 'single_pkg', label: '单包补丁 (--module webviz)', pillClass: 'pill-driver' }
      ]
    },
    {
      id: 'active_probes',
      title: '启用协议探针层 (Connector 叠加)',
      mode: 'multi',
      showWhenGraphs: ['DualRepoDecouple'],
      defaultSelected: ['topic_probe', 'webviz_ws'],
      options: [
        { id: 'topic_probe', label: 'qa_topic_probe (C++)', pillClass: 'pill-companion' },
        { id: 'webviz_ws', label: 'qa_webviz_probe (:9090)', pillClass: 'pill-companion' },
        { id: 'srv_param', label: 'qa_srv_param_probe (Py)', pillClass: 'pill-companion' }
      ]
    }
  ],

  taxonomies: [
    {
      id: 'sources',
      title: '外部激励与资产输入 (Zone 0)',
      pillClass: 'pill-src',
      items: [
        { nodeId: 'src_video', label: '固定视频/图片/PCD' },
        { nodeId: 'src_usb30', label: '30fps USB 相机' },
        { nodeId: 'src_cases', label: '175 Atomic JSON' }
      ]
    },
    {
      id: 'connectors',
      title: '跨仓解耦边界 & 探针路由',
      pillClass: 'pill-conn',
      items: [
        { nodeId: 'conn_plugin', label: 'PluginFactory #14 (0 ROS)' },
        { nodeId: 'conn_probes', label: '4类正交探针 (rclcpp/Py)' },
        { nodeId: 'bypass_exempt', label: 'Dec-8 豁免隔离笼 (12)' }
      ]
    }
  ],

  graphs: {
    DualRepoDecouple: {
      tabLabel: '1. DualRepoDecouple (双仓零rclcpp解耦)',
      cam: [0.0, 29.5, 62.0],
      target: [0.0, 0.5, 0],
      sched: 'qa_cases --ros2',
      examples: {
        suite_all: './qa_cases --ros2 --suite all --report /tmp/summary.json --junit /tmp/junit.xml',
        single_pkg: './qa_cases --ros2 --module topsbot_webviz --report /tmp/webviz_patch.json'
      },
      truth: '1) <b>零 ROS 污染红线</b>：<code>components</code>（<code>qa_cases</code> + <code>webui_server</code>）仅通过 POSIX <code>fork/setpgid/killpg</code> + JSON 日志调度，严禁链 <code>rclcpp</code>；<br>2) <b>12 保留模块 = 175 条原子用例</b>，单功能单行 JSON；<br>3) <b>qa_ros2</b> 独占 ROS2 IDL / WebViz :9090 PB 采样，只记录 <code>QA_MEASURE_V2</code> 测量块，把裁决统一交回 <code>JudgeRegistry</code>。',
      beats: [
        { title: '1. 资产与 CLI 入口', focus: ['src_cases', 'conn_plugin', 'worker_suite'], desc: 'CLI11 避开 --json，加载 175 条 JSON' },
        { title: '2. 用例池与 POSIX 编排', focus: ['pool_cases', 'worker_runner', 'conn_probes'], desc: 'Ros2Suite 分发，CaseRunner 修 L261/L328' },
        { title: '3. 探针采数与 SUT 运行', focus: ['src_video', 'src_usb30', 'worker_sut', 'conn_probes'], desc: '固定激励 + 多协议探针落测量块' },
        { title: '4. 策略裁决与报告落盘', focus: ['ext_hub', 'sink_json'], desc: 'JudgeRegistry 11 策略 + SysSnap NPU' }
      ],
      buildScene(state, meta) {
        const mode = state.matrixState.runner_mode || 'suite_all';
        const isSingle = mode === 'single_pkg';
        const probes = state.matrixState.active_probes || new Set(['topic_probe', 'webviz_ws']);
        const hasTopic = probes.has('topic_probe');
        const hasWebviz = probes.has('webviz_ws');
        const hasSrv = probes.has('srv_param');

        return {
          cliExample: meta.examples[mode],
          structSummary: `Ros2SuiteConfig {\n  mode: ${mode}\n  cases: ${isSingle ? '19 (topsbot_webviz)' : '175 across 12 modules'}\n  exempt: 12 modules isolated\n  probes: [${Array.from(probes).join(', ')}]\n  reports: --report / --junit / --html-report\n}`,
          boundaries: [
            { id: 'zone_ext', center: [-13.6, 0.8, 0], size: [3.8, 6.4, 11.4], title: 'ZONE 0: 外部资产', sub: '脱离被测框架', edgeColor: 0x38bdf8 },
            { id: 'zone_comp', center: [-3.4, 0.5, 0], size: [12.4, 5.8, 10.6], title: 'components (0-rclcpp)', sub: 'qa_cases+webui双挂', edgeColor: 0xc084fc },
            { id: 'zone_ros2', center: [9.0, 0.5, 0], size: [10.4, 5.8, 10.6], title: 'qa_ros2 + SUT', sub: 'rclcpp探针+12模块', edgeColor: 0x10b981 }
          ],
          sources: [
            { id: 'src_cases', glyphKind: 'ref_doc', title: isSingle ? 'webviz (19)' : '175 Atomic JSON', sub: '12保留模块', pos: [-14.0, 1.4, -4.2], active: true, labelSide: 1, targetPt: [-9.2, 0.6, -2.5] },
            { id: 'src_video', glyphKind: 'src_video', title: '固定视频/PCD', sub: 'qa_media_pub源', pos: [-14.0, 0.4, 0.0], active: !isSingle, labelSide: -1, targetPt: [5.2, 0.4, 2.2] },
            { id: 'src_usb30', glyphKind: 'src_stream', title: '30fps 相机', sub: '/dev/video0', pos: [-14.0, 0.2, 4.4], active: isSingle || hasWebviz, labelSide: -1, targetPt: [5.2, 0.5, 3.6] }
          ],
          roles: [
            { id: 'conn_plugin', glyphKind: 'conn_1to1', title: 'PluginFactory #14', sub: 'Ros2Plugin(禁--json)', pos: [-7.6, 0.5, -3.4], size: [3.0, 1.8, 2.0], colorHex: 0x0ea5e9, labelSide: -1 },
            { id: 'worker_suite', glyphKind: 'worker_generic', title: 'Ros2Suite', sub: isSingle ? '--module webviz' : '12模块/跳12豁免', pos: [-7.8, 0.5, 3.4], size: [3.0, 1.8, 2.0], colorHex: 0x2563eb, labelSide: -1 },
            { id: 'pool_cases', kind: 'pool', title: 'CasePool', sub: isSingle ? '19 Cases' : '175 Cases', pos: [-2.8, 0.5, -0.4], size: [3.2, 2.1, 2.1], tokenShape: 'packet', colorHex: 0xf59e0b, labelSide: 2 },
            { id: 'worker_runner', glyphKind: 'worker_decode_hw', title: 'CaseRunner', sub: 'PGID+SysSnap(NPU)', pos: [1.4, 0.5, 1.6], size: [3.0, 1.8, 2.0], colorHex: 0x7c3aed, labelSide: -1 },
            { id: 'conn_probes', glyphKind: 'conn_1ton', title: '4类探针路由', sub: `${hasTopic ? 'Topic ' : ''}${hasWebviz ? 'WS:9090 ' : ''}${hasSrv ? 'Srv' : ''}`.trim() || 'ProbeRouter', pos: [6.4, 0.5, -3.4], size: [3.0, 1.8, 2.0], colorHex: 0x0ea5e9, labelSide: 1 },
            { id: 'worker_sut', glyphKind: 'worker_encode', title: 'SUT (12模块)', sub: isSingle ? 'webviz(:9090)' : 'YOLO/CV/OCR等', pos: [6.6, 0.5, 3.6], size: [3.2, 1.8, 2.0], colorHex: 0x059669, labelSide: -1 },
            { id: 'ext_hub', glyphKind: 'comparator', title: 'JudgeRegistry', sub: '11策略+SysPeak', pos: [12.4, 0.5, -3.2], size: [3.0, 1.8, 2.0], colorHex: 0x9333ea, labelSide: 1 },
            { id: 'sink_json', glyphKind: 'save', title: 'ReportWriter', sub: 'JSON/JUnit/HTML', pos: [12.8, 0.5, 3.2], size: [2.8, 1.7, 1.9], colorHex: 0x10b981, labelSide: -1 }
          ],
          pipes: [
            { points: [[-6.1, 0.5, -3.2], [-6.8, 0.5, 0.2], [-7.4, 0.5, 2.3]], colorHex: 0x38bdf8 },
            { points: [[-6.1, 0.5, 3.0], [-4.8, 0.5, 0.2]], colorHex: 0xf59e0b },
            { points: [[-1.5, 0.5, -0.2], [-0.1, 0.5, 1.3]], colorHex: 0xa855f7 },
            { points: [[2.9, 0.5, 0.8], [4.9, 0.5, -2.8]], colorHex: 0x38bdf8 },
            { points: [[3.0, 0.5, 2.0], [5.0, 0.5, 3.2]], colorHex: 0x10b981 },
            { points: [[6.6, 0.5, 2.4], [6.5, 0.5, -2.2]], colorHex: 0x34d399 },
            { points: [[8.0, 0.5, -3.4], [10.8, 0.5, -3.2]], colorHex: 0xa855f7 },
            { points: [[12.5, 0.5, -2.0], [12.7, 0.5, 2.1]], colorHex: 0x10b981 }
          ]
        };
      }
    },

    Dec8ExemptionCage: {
      tabLabel: '2. Dec-8 豁免笼 & LeRobot 0-ROS 旁路',
      cam: [0.0, 26.0, 56.0],
      target: [0.0, 0.5, 0],
      sched: 'Exempt Gate & Bypass',
      examples: { _all: './qa_cases --ros2 --list --case-dir /opt/tbros/humble/share/qa_ros2/cases' },
      truth: '⚠️ <b>两大架构特例（防止误解“全部 24 模块都在跑 ROS2 进程”）</b>：<br>1) <b>12 个 Dec-8 豁免/裁撤模块</b>（深度相机/雷达/IMU/ASR/Gazebo/SO-101/Benchmark/Motor 等）在 <code>Ros2Suite</code> 显式记入跳过清单（0 进程拉起）；<br>2) <b>topsbot_lerobot (2 条用例)</b> 为 <b>0-ROS 纯 Python 环境旁路</b>，不启机械臂也不用 ROS2 Topic。',
      beats: [
        { title: '1. 24 模块总账输入', focus: ['src_cases', 'worker_suite'], desc: 'Ros2Suite 区分保留 vs 豁免' },
        { title: '2. 豁免笼零执行隔离', focus: ['bypass_exempt'], desc: '12 豁免包零 JSON / 零进程' },
        { title: '3. LeRobot 无臂旁路', focus: ['bypass_lerobot', 'ext_hub'], desc: '0-ROS 纯 py_compile + import' }
      ],
      buildScene() {
        return {
          cliExample: './qa_cases --ros2 --list && ./qa_cases --ros2 --module topsbot_lerobot',
          structSummary: 'ExemptionAudit {\n  total_modules: 24\n  retained: 12 (175 JSON cases)\n  exempt_or_dropped: 12 (cases/exempt/skipped_modules.json)\n  lerobot_bypass: 2 cases (qa_lerobot_env.py, 0 ROS launch)\n}',
          boundaries: [
            { id: 'zone_keep', center: [-5.8, 0.5, -2.2], size: [10.4, 4.6, 6.2], title: '保留运行域 (11 ROS2 模块)', sub: '173 ROS2/WS 原子用例', edgeColor: 0x10b981 },
            { id: 'zone_spec', center: [6.5, 0.5, 0.0], size: [12.4, 5.2, 10.8], title: '特殊裁撤 & 0-ROS 旁路域', sub: '12 豁免模块 + LeRobot 旁路', edgeColor: 0xf59e0b }
          ],
          sources: [
            { id: 'src_cases', glyphKind: 'ref_doc', title: '24 模块清单', sub: '175保留/12豁免', pos: [-13.2, 0.5, 1.8], active: true, labelSide: -1, targetPt: [-9.2, 0.5, 1.5] }
          ],
          roles: [
            { id: 'worker_suite', glyphKind: 'worker_generic', title: 'Ros2Suite Filter', sub: '按 retainedModules() 分流', pos: [-7.6, 0.5, 1.8], size: [3.2, 1.9, 2.0], colorHex: 0x2563eb, labelSide: -1 },
            { id: 'pool_cases', kind: 'pool', title: 'ROS2 CasePool', sub: '11模块 · 173槽', pos: [-4.2, 0.5, -3.2], size: [3.2, 1.9, 2.0], tokenShape: 'frame', colorHex: 0x10b981, labelSide: -1 },
            { id: 'bypass_exempt', glyphKind: 'noop_empty', title: 'Exempt Cage (12)', sub: 'Gazebo/SO101/Bench 0执行', pos: [3.4, 0.5, -3.4], size: [3.8, 2.0, 2.2], colorHex: 0x64748b, labelSide: 1 },
            { id: 'bypass_lerobot', glyphKind: 'conn_file', title: 'LeRobot 0-ROS 旁路', sub: 'LEROBOT-01/02', pos: [3.2, 0.5, 3.2], size: [3.8, 1.9, 2.1], colorHex: 0xf59e0b, labelSide: -1 },
            { id: 'ext_hub', glyphKind: 'comparator', title: 'PythonEnvJudge', sub: '验 imports+cli', pos: [10.4, 0.5, 3.2], size: [3.0, 1.8, 2.0], colorHex: 0x9333ea, labelSide: -1 },
            { id: 'sink_json', glyphKind: 'save', title: 'SuiteSummary', sub: 'exempt[] 如实写报告', pos: [10.4, 0.5, -3.4], size: [3.0, 1.8, 2.0], colorHex: 0x059669, labelSide: -1 }
          ],
          pipes: [
            { points: [[-6.6, 0.5, 0.6], [-4.5, 0.5, -2.1]], colorHex: 0x10b981 },
            { points: [[-5.8, 0.5, 1.0], [0.8, 0.5, -3.0]], colorHex: 0x64748b, dashed: true },
            { points: [[-5.8, 0.5, 2.2], [1.2, 0.5, 3.0]], colorHex: 0xf59e0b, dashed: true },
            { points: [[5.2, 0.5, 3.2], [8.8, 0.5, 3.2]], colorHex: 0xa855f7 },
            { points: [[4.8, 0.5, -3.4], [8.8, 0.5, -3.4]], colorHex: 0x64748b, dashed: true }
          ]
        };
      }
    },

    ControlVsDataplane: {
      tabLabel: '3. 控制vs数据面 (零拷贝/QoS/WS帧率)',
      cam: [0.0, 23.0, 52.0],
      target: [0.0, 1.2, 0],
      sched: 'Plane Split (Control vs SHM/WS)',
      examples: { _all: '// 上层 POSIX JSON 控制面 vs 下层 FastDDS SHM + WebViz :9090 数据面' },
      truth: '🔍 <b>正交维度 F（控制面 vs 数据面）</b>：<br>1) <b>上方青层（控制面 y=+3.0）</b>只跑 CLI 参数、<code>jsonScalarToString</code>、<code>setpgid/killpg</code>、sysfs NPU 采样与策略裁决；<br>2) <b>下方绿层（数据面 y=-2.8）</b>跑 FastDDS SHM/DMABUF 帧流、NV12 画布核查与 WS :9090 Protobuf；<br>3) <b>红色虚线</b>标示严禁在控制面/CLI 用 <code>ros2 topic hz</code> 拷贝大图造成假低帧率！',
      beats: [
        { title: '1. 控制面参数与PGID', focus: ['plane_ctrl', 'worker_runner', 'ext_hub'], desc: '轻量参数传递与 NPU sysfs 采集' },
        { title: '2. 数据面 SHM & WS 流', focus: ['plane_data', 'worker_sut', 'conn_probes'], desc: '零拷贝 Topic 与 Protobuf 30fps' },
        { title: '3. 规避隐式拷贝陷阱', focus: ['conn_probes', 'ext_hub'], desc: '禁 ros2 topic hz 大图拷贝' }
      ],
      buildScene() {
        return {
          cliExample: 'qa_webviz_probe.py --ws ws://127.0.0.1:9090 --duration 20 --min-fps 30',
          structSummary: 'Planes {\n  ControlPlane (y=+3.0): CaseRunner + SysSnap + JudgeRegistry\n  DataPlane    (y=-2.8): /dev/shm FastDDS + WebViz :9090 PB\n  AntiPattern  (rose)  : ros2 topic hz CPU copy -> false low FPS\n}',
          planes: [
            { id: 'plane_ctrl', title: '控制面 Control Plane (零 rclcpp)', sub: 'POSIX参数 · PGID · NPU采样', x: 0, y: 2.8, z: 0, width: 25, depth: 8.5, colorHex: 0x38bdf8, labelX: -0.5, labelY: 3.3, labelZ: -3.8 },
            { id: 'plane_data', title: '数据面 Data Plane (SHM / WebViz)', sub: '零拷贝帧流 · FNV-1a · Proto3', x: 0, y: -2.8, z: 0, width: 25, depth: 8.5, colorHex: 0x10b981, labelX: 0.0, labelY: -2.1, labelZ: 4.0 }
          ],
          roles: [
            { id: 'worker_runner', glyphKind: 'worker_decode_hw', title: 'CaseRunner', sub: 'jsonScalar+killpg', pos: [-8.5, 4.4, 0], size: [3.2, 1.8, 2.0], colorHex: 0x0284c7, labelSide: 1 },
            { id: 'ext_hub', glyphKind: 'comparator', title: 'JudgeRegistry', sub: '11策略 + SysPeak(NPU)', pos: [7.8, 4.4, 0], size: [3.4, 1.8, 2.0], colorHex: 0x9333ea, labelSide: 1 },
            { id: 'worker_sut', glyphKind: 'worker_encode', title: 'SUT + qa_media_pub', sub: 'FastDDS SHM / DMABUF', pos: [-8.5, -1.2, 0], size: [3.4, 1.9, 2.0], colorHex: 0x059669, labelSide: -1 },
            { id: 'conn_probes', glyphKind: 'conn_1ton', title: 'qa_topic / webviz', sub: 'SHM读帧 + :9090 PB', pos: [0.0, -1.2, 0], size: [3.6, 2.0, 2.2], colorHex: 0x0ea5e9, labelSide: -1 },
            { id: 'sink_json', glyphKind: 'save', title: 'QA_MEASURE_V2 log', sub: '首帧/实际FPS/FNV1a', pos: [9.0, -1.2, 0], size: [3.2, 1.8, 2.0], colorHex: 0x10b981, labelSide: -1 }
          ],
          pipes: [
            { points: [[-6.7, 4.4, 0], [6.0, 4.4, 0]], colorHex: 0x38bdf8 },
            { points: [[-8.5, 3.3, 0], [-8.5, -0.1, 0]], colorHex: 0x38bdf8 },
            { points: [[-6.6, -1.2, 0], [-1.9, -1.2, 0]], colorHex: 0x10b981 },
            { points: [[1.9, -1.2, 0], [7.3, -1.2, 0]], colorHex: 0x10b981 },
            { points: [[9.0, -0.2, 0], [7.8, 3.4, 0]], colorHex: 0xa855f7 },
            { points: [[0.0, -0.1, 0.6], [0.0, 3.2, 0.6]], colorHex: 0xf43f5e, dashed: true }
          ]
        };
      }
    },

    ProcessLifecycleSwimlane: {
      tabLabel: '4. PGID 并发泳道 × 清理序 (T0→T5)',
      cam: [-0.5, 29.0, 58.0],
      target: [-0.5, 0.5, 0],
      sched: '3 PGIDs + Reverse killpg()',
      examples: { _all: '// 3 个独立 setpgid(0,0) 进程组并发泳道 + Sub -> Launch -> Pub 对称销毁锁序' },
      truth: '🧵 <b>正交维度 A（3 进程组并发泳道 × 清理序）</b>：<br>1) 每条原子用例并行存活 <b>Pub / SUT / Probe</b> 三条独立进程组泳道，父进程侧同步运行 <code>SystemSnapshotCollector</code>；<br>2) 若 SUT Launch 启动 1s 内秒退直接判 <code>kExitSetup=2</code>；<br>3) 收尾必须按 <b>Sub → Launch → Pub</b> 逆序 <code>killpg()</code>，彻底消灭孤儿 ROS2 节点。',
      beats: [
        { title: '1. Pub 激励先行起流', focus: ['worker_sut', 'lock_pgid'], desc: 'pgid=P1 起流 + delay_sec' },
        { title: '2. SUT 与 Probe 对接', focus: ['worker_runner', 'conn_probes'], desc: 'pgid=P2+P3 就绪 + 秒退监测' },
        { title: '3. 逆序 killpg 对称收尾', focus: ['lock_pgid', 'ext_hub'], desc: 'Sub -> Launch -> Pub 逐组回收' }
      ],
      buildScene() {
        return {
          viewKind: 'concurrency',
          cliExample: '// fork() -> setpgid(0,0) -> waitStartupDelay -> watch() -> killpg(pid, SIGTERM)',
          structSummary: 'PGID_Lanes {\n  Lane 0 (z=-5.2): children_[pub]   (qa_media_pub)\n  Lane 1 (z= 0.0): children_[sut]   (ros2 launch / cli)\n  Lane 2 (z=+5.2): children_[probe] (qa_topic_probe / ws_probe)\n  CleanupOrder   : probe -> sut -> pub (never reverse!)\n}',
          swimlanes: [
            { id: 'lane_pub', title: 'Lane0:Pub PGID', sub: 'qa_media_pub', z: -5.4, cx: 1.5, width: 25, colorHex: 0x38bdf8 },
            { id: 'lane_sut', title: 'Lane1:SUT PGID', sub: 'ros2 launch', z: 0.0, cx: 1.5, width: 25, colorHex: 0xa855f7 },
            { id: 'lane_sub', title: 'Lane2:Probe', sub: '探针 + NPU采集', z: 5.4, cx: 1.5, width: 25, colorHex: 0x10b981 }
          ],
          nodes: [
            { id: 'worker_sut', glyphKind: 'worker_decode_hw', title: 'T2 spawn(Pub)', sub: 'setpgid(0,0)', pos: [-4.5, 0.8, -5.4], size: [3.2, 1.8, 2.0], colorHex: 0x2563eb, labelSide: 1 },
            { id: 'worker_runner', glyphKind: 'worker_generic', title: 'T3 spawn(SUT)', sub: 'exec + 1s探活', pos: [-2.2, 0.8, 0.0], size: [3.2, 1.8, 2.0], colorHex: 0x7c3aed, labelSide: -1 },
            { id: 'conn_probes', glyphKind: 'conn_1ton', title: 'T4 spawn(Probe)', sub: '写 QA_MEASURE', pos: [2.2, 0.8, 5.4], size: [3.2, 1.8, 2.0], colorHex: 0x0ea5e9, labelSide: 1 },
            { id: 'ext_hub', glyphKind: 'comparator', title: 'Judge + Report', sub: 'CheckRow+SysPeak', pos: [10.4, 0.8, 5.4], size: [3.0, 1.8, 2.0], colorHex: 0x059669, labelSide: -1 }
          ],
          locks: [
            { id: 'lock_pgid', title: 'PGID Barrier + killpg', sub: 'Sub→Launch→Pub 逆序回收', pos: [6.4, 0.8, -2.4], labelSide: 1 }
          ],
          pipes: [
            { points: [[-2.7, 0.8, -5.4], [4.6, 0.8, -2.4]], colorHex: 0x38bdf8 },
            { points: [[-0.5, 0.8, -0.5], [4.6, 0.8, -1.8]], colorHex: 0xa855f7, dashed: true },
            { points: [[-0.5, 0.8, 0.6], [1.2, 0.8, 4.3]], colorHex: 0x10b981 },
            { points: [[3.9, 0.8, 5.4], [8.8, 0.8, 5.4]], colorHex: 0x10b981 }
          ]
        };
      }
    },

    CaseStateMachineFSM: {
      tabLabel: '5. 原子用例状态机 FSM (所有权与故障回收)',
      cam: [0.0, 25.0, 52.0],
      target: [0.0, 0.5, 0],
      sched: 'Case Lifecycle & Recovery',
      examples: { _all: '// DISCOVERED -> SPAWNING -> MEASURING -> JUDGING / FAULT_KILLPG -> REPORTED' },
      truth: '🔄 <b>正交维度 B+E（用例生命周期 FSM × 异常清理）</b>：<br>1) 每一态明确归属责任对象（<code>Ros2Suite</code> vs <code>CaseRunner</code> vs <code>JudgeRegistry</code>）；<br>2) 红色虚线确保任一阶段遇到启动秒退 <code>kExitSetup(2)</code>、探针超时或负例失败时，强制回到 <code>FAULT_KILLPG</code> 清空全部子进程组，绝无残余节点。',
      beats: [
        { title: '1. 扫描过滤与 PGID 拉起', focus: ['st_disc', 'st_spawn'], desc: 'Ros2Suite -> CaseRunner' },
        { title: '2. 采样监控与策略判定', focus: ['st_meas', 'st_judge'], desc: 'QA_MEASURE + SysPeak -> CheckRow' },
        { title: '3. 异常逆序回收闭环', focus: ['st_fault', 'st_disc'], desc: 'killpg 归零，零孤儿进程泄漏' }
      ],
      buildScene() {
        return {
          viewKind: 'lifecycle',
          cliExample: '// Exit codes: kExitOk(0) | kExitMismatch(1) | kExitSetup(2 -> always killpg)',
          structSummary: 'CaseFSM {\n  DISCOVERED (Suite) -> SPAWNING_PGID (Runner)\n  -> MEASURING (watch+SysSnap) -> JUDGING (JudgeRegistry)\n  SetupErr/Timeout -> FAULT_KILLPG (stopChild reverse)\n}',
          states: [
            { id: 'st_disc', title: 'DISCOVERED', owner: 'Ros2Suite (175选通)', stateKind: 'terminal', pos: [-10.5, 0.5, 0.0], labelSide: -1 },
            { id: 'st_spawn', title: 'SPAWNING_PGID', owner: 'CaseRunner (3组PID)', stateKind: 'normal', pos: [-4.5, 0.5, -4.2], labelSide: 1 },
            { id: 'st_meas', title: 'MEASURING', owner: 'Probes + SysSnap', stateKind: 'wait', pos: [2.5, 0.5, -4.2], labelSide: 1 },
            { id: 'st_judge', title: 'JUDGING', owner: 'JudgeRegistry (11策略)', stateKind: 'ready', pos: [9.5, 0.5, -4.2], labelSide: 1 },
            { id: 'st_fault', title: 'FAULT_KILLPG', owner: 'stopChild(逆序释放)', stateKind: 'fault', pos: [-0.5, 0.5, 4.4], labelSide: -1 }
          ],
          transitions: [
            { points: [[-9.2, 0.5, -1.0], [-6.0, 0.5, -3.8]], colorHex: 0x38bdf8 },
            { points: [[-2.7, 0.5, -4.2], [0.7, 0.5, -4.2]], colorHex: 0xf59e0b },
            { points: [[4.3, 0.5, -4.2], [7.7, 0.5, -4.2]], colorHex: 0x10b981 },
            { points: [[-4.5, 0.5, -2.5], [-1.5, 0.5, 2.8]], colorHex: 0xf43f5e, dashed: true },
            { points: [[2.5, 0.5, -2.5], [0.2, 0.5, 2.8]], colorHex: 0xf43f5e, dashed: true },
            { points: [[-2.2, 0.5, 4.2], [-9.2, 0.5, 1.0]], colorHex: 0xf43f5e, dashed: true }
          ]
        };
      }
    }
  }
};
