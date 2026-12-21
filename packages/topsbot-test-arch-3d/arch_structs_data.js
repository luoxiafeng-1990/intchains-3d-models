// Generated from on-disk C++/Python headers & protos (100% implemented)
window.PROJECT_STRUCT_CATEGORIES = [{"id": "all", "label": "全部(17)"}, {"id": "engine", "label": "components零ROS引擎(8)"}, {"id": "probe", "label": "qa_ros2多协议探针(5)"}, {"id": "protocol", "label": "用例JSON与报告(4)"}];
window.PROJECT_STRUCT_DEFAULT_CHAIN = ["Ros2Plugin", "Ros2Suite", "CaseRunner"];
window.PROJECT_STRUCT_PRESETS = [{"label": "CLI→Ros2Suite→CaseRunner→Summary", "chain": ["Ros2Plugin", "Ros2Suite", "CaseRunner", "SuiteSummary"]}, {"label": "CaseRunner→JudgeRegistry→CheckRow", "chain": ["CaseRunner", "JudgeRegistry", "JudgeContext", "CheckRow"]}, {"label": "WebViz PB + TopicProbe + SysSnap(NPU)", "chain": ["QaWebVizProbe", "WebFrameMessage", "QaTopicProbe", "SystemSnapshotCollector"]}];
window.PROJECT_STRUCT_DB = {
  "Ros2Plugin": {
    "name": "class Ros2Plugin : public IOptionPlugin [已实现]",
    "cat": "engine",
    "loc": "components/test_cases/ros2/Ros2Plugin.hpp:19",
    "role": "UTILITY 插件 #14 (PluginFactory::kPlugins 继 sys 之后，qa_cases + webui_server 双目标共挂)；禁注册 --json（GlobalCliOptions.cpp:71 独占），改用 --report/-r/--junit。",
    "fields": [
      {
        "name": "case_path_",
        "type": "std::string",
        "val": "--case/-c",
        "note": "单条原子用例 JSON 路径"
      },
      {
        "name": "case_dir_",
        "type": "std::string",
        "val": "/usr/lib/qa_ros2/cases",
        "note": "默认含 12 模块共 175 条用例"
      },
      {
        "name": "module_filter_",
        "type": "std::string",
        "val": "--module/-m",
        "note": "单包补丁触发（如 topsbot_webviz）"
      },
      {
        "name": "suite_filter_",
        "type": "std::string",
        "val": "all|rc1|smoke|perf|rob|stab|12",
        "note": "批量套件过滤"
      },
      {
        "name": "report_path_",
        "type": "std::string",
        "val": "--report/-r",
        "note": "避开 GlobalCliOptions 全局 --json"
      },
      {
        "name": "junit_path_",
        "type": "std::string",
        "val": "--junit",
        "note": "CI/发版消费的 JUnit XML 路径"
      },
      {
        "name": "html_path_",
        "type": "std::string",
        "val": "--html-report",
        "note": "交互式 HTML 汇总报告"
      },
      {
        "name": "logger_",
        "type": "log4cplus::Logger",
        "val": "\"qa_cases.ros2\"",
        "note": "复用 components 日志静默体系"
      }
    ]
  },
  "Ros2Suite": {
    "name": "class Ros2Suite [对齐 SysSuite · 已实现]",
    "cat": "engine",
    "loc": "components/test_cases/ros2/Ros2Suite.hpp:44",
    "role": "负责发现与筛选 12 个保留模块（175 条原子用例），隔离 12 个豁免模块，串行驱动 CaseRunner 并输出 Result: PASSED/FAILED。",
    "fields": [
      {
        "name": "config_",
        "type": "Ros2SuiteConfig",
        "sub": "Ros2SuiteConfig",
        "key": true,
        "val": "case_dir/module/suite",
        "note": "由 Ros2Plugin 装配下沉"
      },
      {
        "name": "retainedModules()",
        "type": "const vector<string>&",
        "val": "12 retained",
        "note": " topsbot_usb_cam..topsbot_lerobot"
      },
      {
        "name": "exemptModules()",
        "type": "const vector<ExemptModuleInfo>&",
        "val": "12 skipped",
        "note": "外设/裁撤/未上线包的 Dec-8 豁免清单"
      },
      {
        "name": "discoverAndFilter()",
        "type": "static vector<DiscoveredCase>",
        "val": "175 cases max",
        "note": "支持 alias normalizeModuleName()"
      },
      {
        "name": "runner_",
        "type": "CaseRunner",
        "sub": "CaseRunner",
        "key": true,
        "note": "逐条用例执行 T0→T5 生命周期"
      },
      {
        "name": "summary_",
        "type": "SuiteSummary",
        "sub": "SuiteSummary",
        "key": true,
        "note": "汇聚 PASS/FAIL/XFAIL/SKIP 与 ReportWriter"
      }
    ]
  },
  "Ros2SuiteConfig": {
    "name": "struct Ros2SuiteConfig [已实现]",
    "cat": "engine",
    "loc": "components/test_cases/ros2/Ros2Suite.hpp:20",
    "role": "Ros2Plugin 从 CLI11 收集后下传给 Ros2Suite::run() 的值对象配置。",
    "fields": [
      {
        "name": "case_dir / case_path",
        "type": "std::string",
        "val": "dir or single file",
        "note": "单条覆盖或全目录扫描"
      },
      {
        "name": "module_filter / suite_filter",
        "type": "std::string",
        "val": "topsbot_webviz / all",
        "note": "模块及 suite 过滤"
      },
      {
        "name": "tag_filter / exclude_tags",
        "type": "std::string",
        "val": "逗号分隔 tags",
        "note": "smoke/fps30/negative 等标签筛选"
      },
      {
        "name": "work_dir / dry_run",
        "type": "std::string / bool",
        "val": "/tmp/qa_ros2_work",
        "note": "干跑只打印展开命令不 fork"
      },
      {
        "name": "report / junit / html_path",
        "type": "std::string",
        "val": "三路报告导出路径",
        "note": "交由 ReportWriter::writeAll"
      }
    ]
  },
  "CaseRunner": {
    "name": "class CaseRunner [零rclcpp POSIX编排 · 已实现]",
    "cat": "engine",
    "loc": "components/test_cases/ros2/CaseRunner.hpp:32",
    "role": "修复了 feat-ros2 非 string 参数静默丢失（jsonScalarToString）与 subscriber QoS/msg_type 漏透传，独立 PGID 管控三进程，复用 SystemSnapshotCollector 采集 NPU。",
    "fields": [
      {
        "name": "spec_",
        "type": "nlohmann::json",
        "val": "v2 atomic case",
        "note": "单个功能点完整规约"
      },
      {
        "name": "pub_cmd_ / launch_cmd_ / sub_cmd_",
        "type": "std::vector<std::string>",
        "val": "argv+",
        "note": "buildCommands() 按 ros2_launch/cli/python 分派"
      },
      {
        "name": "children_",
        "type": "std::vector<Child>",
        "sub": "Child",
        "key": true,
        "val": "up to 3 PGIDs",
        "note": "Sub → Launch → Pub 严格逆序 killpg()"
      },
      {
        "name": "sys_collector_",
        "type": "perf::SystemSnapshotCollector",
        "sub": "SystemSnapshotCollector",
        "key": true,
        "note": "复用 libcomponents.la CPU/Mem/NPU 采集"
      },
      {
        "name": "record_",
        "type": "CaseResultRecord",
        "sub": "CaseResultRecord",
        "key": true,
        "note": "保存 checks/measurements/system_peak"
      },
      {
        "name": "judges_",
        "type": "JudgeRegistry&",
        "sub": "JudgeRegistry",
        "key": true,
        "note": "evaluateAll() 显式策略判定"
      }
    ]
  },
  "Child": {
    "name": "struct CaseRunner::Child [已实现]",
    "cat": "engine",
    "loc": "components/test_cases/ros2/CaseRunner.hpp:54",
    "role": "受控子进程组描述符：fork 后双端 setpgid(pid, pid) 消除竞态，防 ros2 launch 残留孤儿进程。",
    "fields": [
      {
        "name": "role",
        "type": "std::string",
        "val": "\"pub\" | \"launch\" | \"sub\"",
        "note": "角色标识"
      },
      {
        "name": "pid",
        "type": "pid_t",
        "val": "pgid == pid",
        "note": "stopChild() 以负 pid/pgid 杀整棵进程树"
      },
      {
        "name": "done / exit_code",
        "type": "bool / int",
        "val": "waitpid(WNOHANG)",
        "note": "launch <1s 退出即触发 kExitSetup(2)"
      },
      {
        "name": "stdout_path",
        "type": "std::string",
        "val": "<work_dir>/<role>.log",
        "note": "含 QA_MEASURE_BEGIN/END 块"
      },
      {
        "name": "env_prefix / argv",
        "type": "string / vector<string>",
        "val": "FASTDDS_DMABUF...",
        "note": "单用例环境变量注入"
      }
    ]
  },
  "JudgeRegistry": {
    "name": "class JudgeRegistry [仿 OpencvOpRegistry · 已实现]",
    "cat": "engine",
    "loc": "components/test_cases/ros2/JudgeRegistry.hpp:45",
    "role": "显式注册 11 种 IJudgeStrategy（避免 --as-needed 丢静态注册），未知策略名直接报错 FAIL。",
    "fields": [
      {
        "name": "strategies_",
        "type": "std::map<string, Factory>",
        "val": "11 built-in strategies",
        "note": "topic_msg/pose_contract/webviz_fps/ocr_rate/seg/cls/pc2/srv/py/art/sys"
      },
      {
        "name": "reg()",
        "type": "void(string, Factory)",
        "val": "registerBuiltinJudges()",
        "note": "幂等显式注入所有策略"
      },
      {
        "name": "evaluateAll()",
        "type": "vector<CheckRow>(names, ctx)",
        "sub": "CheckRow",
        "key": true,
        "note": "遍历策略并拍平所有断言行"
      },
      {
        "name": "ctx",
        "type": "const JudgeContext&",
        "sub": "JudgeContext",
        "key": true,
        "note": "只读测量 JSON + criterion + SystemPeak"
      }
    ]
  },
  "JudgeContext": {
    "name": "struct JudgeContext [已实现]",
    "cat": "engine",
    "loc": "components/test_cases/ros2/JudgeRegistry.hpp:21",
    "role": "策略判定上下文快照，完全脱离 ROS2 运行态，只消费文本与 JSON。",
    "fields": [
      {
        "name": "spec / measure / criterion",
        "type": "const nlohmann::json&",
        "val": "case+QA_MEASURE_V2",
        "note": "用例阈值与探针实际输出"
      },
      {
        "name": "has_measure",
        "type": "bool",
        "val": "true|false",
        "note": "缺测量块且未允许跳过直接 FAIL"
      },
      {
        "name": "peak",
        "type": "const SystemPeak&",
        "sub": "SystemPeak",
        "key": true,
        "note": "窗口内 CPU/Mem/NPU/温区峰值"
      },
      {
        "name": "pub/launch_exit_code",
        "type": "int",
        "val": "exit status",
        "note": "支撑负例干净退出（如 720p 拒收）校验"
      },
      {
        "name": "sub/launch_log_path",
        "type": "std::string",
        "val": "日志路径",
        "note": "用于 ECMAScript 正则匹配 stderr"
      }
    ]
  },
  "SystemSnapshotCollector": {
    "name": "class perf::SystemSnapshotCollector [跨套件复用]",
    "cat": "engine",
    "loc": "components/include/common/SystemSnapshot.hpp:31",
    "role": "直接复用 libcomponents.la 现有采样器采集 /proc/stat CPU、/proc/meminfo 及 VIPLite dev0 NPU 负载。",
    "fields": [
      {
        "name": "collect_npu_",
        "type": "bool",
        "val": "true",
        "note": "AI 用例同步追踪 NPU core_loading"
      },
      {
        "name": "begin_cpu_ / readCpuStat()",
        "type": "CpuStat",
        "val": "/proc/stat delta",
        "note": "窗口差分计算 CPU 使用率"
      },
      {
        "name": "readMemoryUsedMB()",
        "type": "double",
        "val": "MemTotal-MemAvailable",
        "note": "整机真实内存占用"
      },
      {
        "name": "readNpuInferenceMs()",
        "type": "vector<double>",
        "val": "viplite/dev0/core_loading",
        "note": "各 NPU 核心推理忙时比"
      },
      {
        "name": "readNpuAvgUtilization()",
        "type": "double",
        "val": "avg_utilization",
        "note": "10s 滑动硬件利用率"
      },
      {
        "name": "readNpuClockMHz()",
        "type": "double",
        "val": "vip_freq",
        "note": "当前 NPU 运行频率 MHz"
      }
    ]
  },
  "QaTopicProbe": {
    "name": "class QaTopicProbe : public rclcpp::Node [已实现]",
    "cat": "probe",
    "loc": "qa_ros2/src/qa_topic_probe.cpp:124",
    "role": "多协议 C++ ROS2 订阅探针（758 行，只采数不裁决）：支持 9 种消息类型、完整 QoS 透传、NV12 画布核查与 FNV-1a 防死图哈希。",
    "fields": [
      {
        "name": "msg_type_",
        "type": "std::string",
        "val": "Image/TbMsg/Det/Ocr/Seg/Cls/PC2",
        "note": "subscribePrimary() 动态模板挂载"
      },
      {
        "name": "qos_depth / rel / dur_",
        "type": "int / string",
        "val": "透传不写死",
        "note": "volatile/transient_local + best_effort/reliable"
      },
      {
        "name": "first_message_ms_",
        "type": "double",
        "val": "首帧耗时",
        "note": "毫秒级首帧延迟统计"
      },
      {
        "name": "avg_interval_ms_ / fps",
        "type": "double",
        "val": "平均帧间隔 & FPS",
        "note": "支撑 PPOCR>=1Hz / CenterPoint>=2Hz"
      },
      {
        "name": "payload_hash_fnv1a",
        "type": "uint32_t",
        "val": "FNV-1a 去重计数",
        "note": "防连续吐相同缓存死帧假 PASS"
      },
      {
        "name": "tb_payload_stats_",
        "type": "TargetStats",
        "sub": "TbPerceptionTargets",
        "note": "COCO-17 关键点数与空场 targets=[] 心跳"
      }
    ]
  },
  "QaMediaPub": {
    "name": "class QaMediaPub : public rclcpp::Node [已实现]",
    "cat": "probe",
    "loc": "qa_ros2/src/qa_media_pub.cpp:237",
    "role": "固定确定性激励源（623 行）：从视频帧/图片目录/PCD 点云或合成黑屏/噪声图发流，取代不稳定的真机硬件外设。",
    "fields": [
      {
        "name": "mode_",
        "type": "std::string",
        "val": "video|image_dir|pcd|synthetic|empty",
        "note": "按 case.json publisher 参数切换"
      },
      {
        "name": "rate_hz_ / topic_",
        "type": "double / string",
        "val": "30.0 /tbmem_img",
        "note": "依赖修复后 jsonScalarToString 透传"
      },
      {
        "name": "fillAndPubTbMsg()",
        "type": "void",
        "val": "TbMsg480/540/1080P",
        "note": "模拟上游相机/CV 前置零拷贝/像素格式输出"
      },
      {
        "name": "loadPcdOrSynthetic()",
        "type": "sensor_msgs::PointCloud2",
        "val": "PointXYZI",
        "note": "驱动 topsbot_centerpoint 固定点云用例"
      }
    ]
  },
  "QaWebVizProbe": {
    "name": "QaWebVizProbe (scripts/qa_webviz_probe.py) [已实现]",
    "cat": "probe",
    "loc": "qa_ros2/scripts/qa_webviz_probe.py:161",
    "role": "Dec-8 会审指定帧率探针（337 行）：零外部 ws 库依赖（自实现 RFC6455 AsyncWebSocket），直连 :9090 解码 WebFrameMessage proto3。",
    "fields": [
      {
        "name": "ws_url / duration_sec",
        "type": "str / float",
        "val": "ws://127.0.0.1:9090",
        "note": "跳过 ros2 topic hz 大图反序列化拷贝"
      },
      {
        "name": "collect_ws_stream()",
        "type": "async coro",
        "val": "topsbot_web_pb2.WebFrameMessage",
        "sub": "WebFrameMessage",
        "key": true,
        "note": "实时统计 ws_preview_fps 与非空 jpeg 数"
      },
      {
        "name": "overlays_seen",
        "type": "list[str]",
        "val": "targets/ocr/seg/cls",
        "note": "核查 AI 推理结果在浏览器端实际叠加"
      },
      {
        "name": "check_http()",
        "type": "HTTP GET",
        "val": ":8080/:9090 HTML 200",
        "note": "验证前端静态资源可访问"
      }
    ]
  },
  "WebFrameMessage": {
    "name": "message topsbot.web.WebFrameMessage [Proto3]",
    "cat": "probe",
    "loc": "qa_ros2/scripts/topsbot_web_pb2.py + proto/",
    "role": "WebViz 后端向浏览器推送的核心 Protobuf 帧结构。",
    "fields": [
      {
        "name": "channel_id / sequence_id",
        "type": "uint32 / uint64",
        "val": "多路序号",
        "note": "检测单双通道混流或丢帧"
      },
      {
        "name": "timestamp_ns",
        "type": "uint64",
        "val": "纳秒戳",
        "note": "统计 WS 端到端帧间隔"
      },
      {
        "name": "image",
        "type": "ImagePayload",
        "val": "bytes jpeg + width*height",
        "note": "必须含有效 JPEG 荷载才计为真实预览帧"
      },
      {
        "name": "overlay",
        "type": "OverlayPayload",
        "val": "targets/ocr/seg/cls",
        "note": "区分无叠加原图与感知叠加流"
      }
    ]
  },
  "TbPerceptionTargets": {
    "name": "msg tb_det_msgs/TbPerceptionTargets [IDL]",
    "cat": "probe",
    "loc": "qa_ros2/src/qa_topic_probe.cpp:295",
    "role": "topsbot_yolo / keypoints / ai_infer 的共享检测输出 IDL。",
    "fields": [
      {
        "name": "header",
        "type": "std_msgs/Header",
        "val": "stamp + frame_id",
        "note": "空场无人时 header.stamp 须继续跳变（心跳契约）"
      },
      {
        "name": "fps / perfs",
        "type": "int16 / TbPerf[]",
        "val": "阶段耗时",
        "note": "preprocess/infer/postprocess ms"
      },
      {
        "name": "targets",
        "type": "TbTarget[]",
        "val": "rois + points[17]",
        "note": "Pose 场景验证 COCO-17 关键点完整性"
      }
    ]
  },
  "SuiteSummary": {
    "name": "struct SuiteSummary [已实现]",
    "cat": "protocol",
    "loc": "components/test_cases/ros2/ReportWriter.hpp:39",
    "role": "Ros2Suite 全量/单包运行总账对象，驱动 summary.json / junit.xml / html_report 导出。",
    "fields": [
      {
        "name": "module_filter / suite_filter",
        "type": "std::string",
        "val": "all | topsbot_webviz",
        "note": "追踪单包补丁范围"
      },
      {
        "name": "total/passed/failed/xfailed/skipped",
        "type": "int counters",
        "val": "五态精准计数",
        "note": "allPassed() 要求 failed==0 && setup_errors==0"
      },
      {
        "name": "cases",
        "type": "vector<CaseResultRecord>",
        "sub": "CaseResultRecord",
        "key": true,
        "note": "全量 175 条原子用例明细"
      },
      {
        "name": "exempt_modules",
        "type": "vector<ExemptModuleInfo>",
        "val": "12 exempt",
        "note": "审计留痕所有会审豁免项"
      }
    ]
  },
  "CaseResultRecord": {
    "name": "struct CaseResultRecord [已实现]",
    "cat": "protocol",
    "loc": "components/test_cases/ros2/ReportWriter.hpp:17",
    "role": "单条原子用例最终审计记录，挂载 JudgeRegistry 逐项 CheckRow 与 SystemPeak。",
    "fields": [
      {
        "name": "id / name / module",
        "type": "std::string",
        "val": "YOLO-01 / topsbot_yolo",
        "note": "1:1 映射飞书多维表行"
      },
      {
        "name": "outcome / expected / actual",
        "type": "std::string",
        "val": "PASS|FAIL|XFAIL|SKIP",
        "note": "区分真实失败与预期负例"
      },
      {
        "name": "checks",
        "type": "vector<CheckRow>",
        "sub": "CheckRow",
        "key": true,
        "note": "多策略明细断言行"
      },
      {
        "name": "measurements / system_peak",
        "type": "nlohmann::json",
        "sub": "SystemPeak",
        "key": true,
        "note": "探针原始数与 NPU/CPU 峰值"
      }
    ]
  },
  "CheckRow": {
    "name": "struct CheckRow [已实现]",
    "cat": "protocol",
    "loc": "components/test_cases/ros2/Ros2Types.hpp:25",
    "role": "最小断言证据单元（CaseRunner / JudgeRegistry / ReportWriter 共用 POD）。",
    "fields": [
      {
        "name": "name",
        "type": "std::string",
        "val": "yolo_pose_contract / webviz_ws_fps",
        "note": "判定项名"
      },
      {
        "name": "verdict",
        "type": "std::string",
        "val": "\"PASS\" | \"FAIL\" | \"SKIP\"",
        "note": "最终结论"
      },
      {
        "name": "detail",
        "type": "std::string",
        "val": "kps=17, avg_fps=30.1",
        "note": "含阈值与实测值对照"
      }
    ]
  },
  "SystemPeak": {
    "name": "struct SystemPeak [已实现]",
    "cat": "protocol",
    "loc": "components/test_cases/ros2/Ros2Types.hpp:32",
    "role": "Test window CPU/RAM/Disk/Thermal/EA65xx NPU peak telemetry。",
    "fields": [
      {
        "name": "cpu_percent / memory_used_mb",
        "type": "double",
        "val": "perf::SystemSnapshot",
        "note": "/proc/stat + /proc/meminfo"
      },
      {
        "name": "has_npu / npu_busy_percent",
        "type": "bool / vector<double>",
        "val": "viplite core_loading",
        "note": "多核负载监控"
      },
      {
        "name": "npu_hw_util_percent / clk_mhz",
        "type": "double",
        "val": "avg_util / vip_freq",
        "note": "防 NPU 降频假跑"
      }
    ]
  }
};
