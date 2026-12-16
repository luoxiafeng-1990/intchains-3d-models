// AST & Dec-8 Review verified Struct & Contract Data
window.PROJECT_STRUCT_CATEGORIES = [{"id": "all", "label": "全部(13)"}, {"id": "engine", "label": "components引擎与模式(6)"}, {"id": "probe", "label": "qa_ros2探针与消息(5)"}, {"id": "protocol", "label": "用例JSON与报告(2)"}];
window.PROJECT_STRUCT_DEFAULT_CHAIN = ["Ros2Plugin", "Ros2Suite", "CaseRunner"];
window.PROJECT_STRUCT_PRESETS = [{"label": "CLI→Ros2Suite→CaseRunner→报告", "chain": ["Ros2Plugin", "Ros2Suite", "CaseRunner", "SuiteSummary"]}, {"label": "用例JSON→多型探针→策略注册表", "chain": ["CaseJsonSpecV2", "QaTopicProbe", "JudgeRegistry", "CheckRow"]}, {"label": "WebViz Protobuf+SysSnap(NPU)", "chain": ["QaWebVizProbe", "WebFrameMessage", "QaMeasureV2", "SystemSnapshotCollector"]}];
window.PROJECT_STRUCT_DB = {
  "Ros2Plugin": {
    "name": "class Ros2Plugin : public IOptionPlugin [目标改造]",
    "cat": "engine",
    "loc": "components/test_cases/ros2/Ros2Plugin.hpp:32",
    "role": "UTILITY 插件 #14 (PluginFactory::kPlugins 继 sys 之后; qa_cases+webui_server 双链接): 禁注册 --json (会被 GlobalCliOptions 截胡), 用 --report/-r/--junit 分发 Ros2Suite。",
    "fields": [
      {
        "name": "case_path_",
        "type": "std::string",
        "val": "\"cv_crop.json\"",
        "note": "[现有] --case/-c 跑单条用例"
      },
      {
        "name": "case_dir_",
        "type": "std::string",
        "val": "\"/usr/lib/qa_ros2/cases\"",
        "note": "[现有] --case-dir 用例根目录"
      },
      {
        "name": "module_filter_",
        "type": "std::string",
        "val": "\"topsbot_webviz\"",
        "note": "[新增] --module/-m 单包补丁定向触发"
      },
      {
        "name": "suite_name_",
        "type": "std::string",
        "val": "\"rc1\" | \"all\"",
        "note": "[新增] --suite 跑 12 个会审通过模块"
      },
      {
        "name": "report_path_",
        "type": "std::string",
        "val": "\"summary.json\"",
        "note": "[注意] 用 --report/-r 避开 GlobalCliOptions --json"
      },
      {
        "name": "junit_path_",
        "type": "std::string",
        "val": "\"junit.xml\"",
        "note": "[新增] --junit 供 CI/发版消费"
      },
      {
        "name": "html_path_",
        "type": "std::string",
        "val": "\"report.html\"",
        "note": "[新增] --html-report 可视化汇总"
      },
      {
        "name": "dry_run_",
        "type": "bool",
        "val": "false",
        "note": "[现有] 只打印命令不拉起子进程"
      }
    ]
  },
  "Ros2Suite": {
    "name": "class Ros2Suite [对齐 test_cases/sys/SysSuite]",
    "cat": "engine",
    "loc": "components/test_cases/ros2/Ros2Suite.hpp (待实现)",
    "role": "对齐 SysSuite 设计模式：按 module/suite/tag 扫描过滤 12 保留模块，跳过 11 豁免包，末尾打印 Result: PASSED/FAILED 契约并导出报告。",
    "fields": [
      {
        "name": "cfg_",
        "type": "Ros2SuiteConfig",
        "val": "case_dir/module/suite/report",
        "note": "从 Thin Ros2Plugin 下沉配置"
      },
      {
        "name": "cases_",
        "type": "std::vector<CaseEntry>",
        "val": "12 retained modules",
        "note": "仅加载 Dec-8 会审批准的 12 模块 JSON"
      },
      {
        "name": "skipped_exempt_",
        "type": "std::vector<std::string>",
        "val": "11 exempt modules",
        "note": "明确标记豁免/未上线跳过原因"
      },
      {
        "name": "runner_",
        "type": "CaseRunner",
        "sub": "CaseRunner",
        "key": true,
        "note": "逐条拉起单用例 T0→T5 生命周期"
      },
      {
        "name": "summary_",
        "type": "SuiteSummary",
        "sub": "SuiteSummary",
        "key": true,
        "note": "汇总各模块 PASS/FAIL/XFAIL/SKIP"
      }
    ]
  },
  "CaseRunner": {
    "name": "class CaseRunner [目标改造 + 复用 SystemSnapshotCollector]",
    "cat": "engine",
    "loc": "components/test_cases/ros2/CaseRunner.hpp:50",
    "role": "单用例 POSIX 进程编排引擎：修 L261/281 非 string 参数与 L328 QoS 透传；复用 SystemSnapshotCollector (含 NPU) 采样与 JudgeRegistry 策略表。",
    "fields": [
      {
        "name": "spec_",
        "type": "nlohmann::json",
        "sub": "CaseJsonSpecV2",
        "key": true,
        "val": "v2 case.json",
        "note": "完整用例描述树"
      },
      {
        "name": "logger_",
        "type": "log4cplus::Logger",
        "val": "qa_cases.ros2",
        "note": "[复用] 对齐 LoggerGuard/--perf-only 静默控制"
      },
      {
        "name": "paramStringify()",
        "type": "fix[L261/L281]",
        "val": "int/double/bool->str",
        "note": "[修复] 原实现仅认 string 漏掉数值参数"
      },
      {
        "name": "pub_cmd_",
        "type": "std::vector<std::string>",
        "val": "qa_media_pub ...",
        "note": "固定视频/图片库/固定点云/空帧发流"
      },
      {
        "name": "launch_cmd_",
        "type": "std::vector<std::string>",
        "val": "ros2 launch | cli | py",
        "note": "被测 ROS2 节点 / file_cli / LeRobot 脚本"
      },
      {
        "name": "sub_cmd_",
        "type": "std::vector<std::string>",
        "sub": "QaTopicProbe",
        "val": "qa_topic_probe / ws",
        "note": "[修复] 透传 QoS+msg_type 或 WebViz WS 探针"
      },
      {
        "name": "children_",
        "type": "Child[3]",
        "sub": "Child",
        "key": true,
        "note": "独立 PGID 进程组，严格逆序 killpg"
      },
      {
        "name": "sys_collector_",
        "type": "perf::SystemSnapshotCollector",
        "sub": "SystemSnapshotCollector",
        "key": true,
        "note": "[复用] libcomponents.la 现成 CPU/Mem+NPU 采样"
      },
      {
        "name": "judges_",
        "type": "JudgeRegistry&",
        "sub": "JudgeRegistry",
        "key": true,
        "note": "[模式] 委托策略注册表逐项产出 CheckRow"
      },
      {
        "name": "measure_",
        "type": "QaMeasureV2",
        "sub": "QaMeasureV2",
        "val": "QA_MEASURE_V2",
        "note": "从探针 log 解析测量块"
      }
    ]
  },
  "Child": {
    "name": "struct CaseRunner::Child [现有]",
    "cat": "engine",
    "loc": "components/test_cases/ros2/CaseRunner.hpp:71",
    "role": "子进程句柄：fork 后立刻 setpgid(0,0)，防止 ros2 launch 留下孤儿 node 进程。",
    "fields": [
      {
        "name": "pid",
        "type": "pid_t",
        "val": "pgid == pid",
        "note": "killpg(pid, SIGTERM/SIGKILL) 整组清理"
      },
      {
        "name": "done",
        "type": "bool",
        "val": "false -> true",
        "note": "waitpid(WNOHANG) 状态标记"
      },
      {
        "name": "exit_code",
        "type": "int",
        "val": "0 | 128+sig",
        "note": "秒退检查：起后 1s 内挂掉直接判 kExitSetup(2)"
      },
      {
        "name": "stdout_path",
        "type": "std::string",
        "val": "<work_dir>/{pub,launch,sub}.log",
        "note": "独立重定向输出文件"
      }
    ]
  },
  "JudgeRegistry": {
    "name": "class JudgeRegistry [仿 OpencvOpRegistry 显式策略注册]",
    "cat": "engine",
    "loc": "components/test_cases/ros2/JudgeRegistry.hpp (待实现)",
    "role": "对齐 OpencvOpRegistry 模式：以 registerBuiltinJudges() 在组合根显式注册策略工厂（避免 --as-needed 丢静态构造），取代巨大 if-else。",
    "fields": [
      {
        "name": "strategies_",
        "type": "std::map<string, Factory>",
        "val": "topic/pose/ws/srv/env",
        "note": "按 judge_type 查表创建策略"
      },
      {
        "name": "registerBuiltinJudges()",
        "type": "void(JudgeRegistry&)",
        "val": "explicit reg",
        "note": "防 libcomponents.la 静态初始化被裁剪"
      },
      {
        "name": "pose_contract",
        "type": "IJudgeStrategy",
        "sub": "CheckRow",
        "note": "校验 COCO-17 关键点数 + 空场不断流心跳"
      },
      {
        "name": "webviz_fps",
        "type": "IJudgeStrategy",
        "sub": "CheckRow",
        "note": "校验 ws_preview_fps >= 30.0 (browser门禁)"
      },
      {
        "name": "sys_guard",
        "type": "IJudgeStrategy",
        "sub": "SystemSnapshotCollector",
        "note": "复用 SystemSnapshot NPU/CPU/Mem + statvfs/温区"
      }
    ]
  },
  "SystemSnapshotCollector": {
    "name": "class perf::SystemSnapshotCollector [复用现有]",
    "cat": "engine",
    "loc": "components/include/common/SystemSnapshot.hpp:31",
    "role": "libcomponents.la 现成系统+NPU采样器：取代 feat-ros2 手写 /proc/stat 与 meminfo 轮子，补齐 EA65xx NPU 核心忙时比与频率。",
    "fields": [
      {
        "name": "begin_cpu_ / end",
        "type": "/proc/stat delta",
        "val": "cpu_usage_percent",
        "note": "[现有] 窗口差分 CPU 占比"
      },
      {
        "name": "readMemoryUsedMB()",
        "type": "/proc/meminfo",
        "val": "MemTotal - MemAvailable",
        "note": "[现有] 整机真实可用内存口径"
      },
      {
        "name": "readNpuInferenceMs()",
        "type": "viplite/dev0/core_loading",
        "val": "npu_busy_percent[]",
        "note": "[现有] YOLO/Seg/OCR 必测 EA65xx NPU 各核负载"
      },
      {
        "name": "readNpuAvgUtilization()",
        "type": "viplite/dev0/avg_utilization",
        "val": "npu_hw_util_percent",
        "note": "[现有] 10s 硬件周期平均利用率"
      },
      {
        "name": "readNpuClockMHz()",
        "type": "viplite/dev0/vip_freq",
        "val": "npu_clk_mhz",
        "note": "[现有] 运行期 NPU 主频监测"
      }
    ]
  },
  "CaseJsonSpecV2": {
    "name": "struct CaseJsonSpecV2 [目标扩展]",
    "cat": "protocol",
    "loc": "qa_ros2/cases/schema_v2.json (规划)",
    "role": "统一用例描述契约（1 功能 = 1 原子 .json）：新增 module/tags/msg_type/webviz_probe/service_calls 与 Pose/OCR/FPS 新判据。",
    "fields": [
      {
        "name": "module",
        "type": "string",
        "val": "\"topsbot_yolo\" 等 12 模块",
        "note": "与 --module 单包增量触发 1:1 对齐"
      },
      {
        "name": "tags",
        "type": "string[]",
        "val": "[\"rc1\", \"pose\", \"no_cam\"]",
        "note": "区分 smoke / fps30 / robustness"
      },
      {
        "name": "publisher",
        "type": "object",
        "val": "binary: qa_media_pub | video | pcd",
        "note": "支持固定视频流、图片集、固定点云、空帧"
      },
      {
        "name": "launch",
        "type": "object",
        "val": "pkg + file + typed params + params_file",
        "note": "支持 ROS launch / file_cli / python 脚本"
      },
      {
        "name": "subscriber",
        "type": "object",
        "sub": "QaTopicProbe",
        "key": true,
        "val": "msg_type + qos + criterion",
        "note": "透传 QoS 与自定义 tb_* 消息类型"
      },
      {
        "name": "webviz_probe",
        "type": "object",
        "sub": "QaWebVizProbe",
        "val": "ws://127.0.0.1:9090 min_fps=30",
        "note": "[新增] 替代 ros2 topic hz 的浏览器端口探针"
      },
      {
        "name": "criterion",
        "type": "object",
        "sub": "CheckRow",
        "val": "min_fps/kps=17/empty_hb/err_regex",
        "note": "JudgeRegistry 策略表只认 JSON 明确写出的阈值"
      }
    ]
  },
  "QaTopicProbe": {
    "name": "class QaTopicProbe : public rclcpp::Node [目标扩展]",
    "cat": "probe",
    "loc": "qa_ros2/src/qa_topic_probe.cpp (由 qa_cv.cpp 演进)",
    "role": "多类型 ROS2 订阅探针（只测量不判定）：从单一 sensor_msgs/Image 扩展支持 9 种 ROS2/tb_* 消息与任意 QoS。",
    "fields": [
      {
        "name": "msg_type_",
        "type": "std::string",
        "val": "Image/TbMsg/Det/Ocr/Seg/PC2",
        "note": "按配置动态挂对应 ROS2 回调"
      },
      {
        "name": "qos_depth_",
        "type": "int",
        "val": "1 | 10 | 30",
        "note": "真实透传，不再写死 10"
      },
      {
        "name": "qos_reliability_",
        "type": "std::string",
        "val": "\"reliable\" | \"best_effort\"",
        "note": "对齐 Humble QoS 兼容契约"
      },
      {
        "name": "qos_durability_",
        "type": "std::string",
        "val": "\"volatile\" | \"transient_local\"",
        "note": "支持晚加入历史缓存验证"
      },
      {
        "name": "first_message_ms_",
        "type": "double",
        "val": "首帧延迟 ms",
        "note": "从建订阅时刻 t_window_start_ 计时"
      },
      {
        "name": "avg_interval_ms_",
        "type": "double",
        "val": "平均帧间隔 + jitter",
        "note": "计算稳态话题频率与抖动"
      },
      {
        "name": "tb_payload_stats_",
        "type": "PayloadStats",
        "sub": "TbPerceptionTargets",
        "note": "统计 targets 数、COCO-17 关键点数、empty_hb"
      }
    ]
  },
  "QaWebVizProbe": {
    "name": "struct QaWebVizProbe (WS :9090 Protobuf) [目标新增]",
    "cat": "probe",
    "loc": "qa_ros2/scripts/qa_webviz_probe.py + topsbot_web.proto",
    "role": "Dec-8 会审专改探针：直连 topsbot_webviz WebSocket 端口收解 WebFrameMessage，验证真实 30fps 预览门禁与叠加层（不用 ros2 topic hz）。",
    "fields": [
      {
        "name": "ws_url",
        "type": "std::string",
        "val": "\"ws://127.0.0.1:9090\"",
        "note": "gateway :9090 或 multi :8080"
      },
      {
        "name": "duration_sec",
        "type": "double",
        "val": "30.0 | 60.0",
        "note": "30s 采样 / [24.5,30) 复采窗口"
      },
      {
        "name": "ws_preview_fps",
        "type": "double",
        "val": "frames / elapsed (>=30.0)",
        "note": "取代偏低的 ros2 topic hz 命令"
      },
      {
        "name": "overlays_seen",
        "type": "string[]",
        "val": "[\"targets\", \"ocr\", \"segmentation\"]",
        "note": "校验 YOLO/SegFormer/OCR/Pose 叠加"
      },
      {
        "name": "msg_pb",
        "type": "WebFrameMessage",
        "sub": "WebFrameMessage",
        "key": true,
        "note": "proto3 反序列化实帧"
      }
    ]
  },
  "WebFrameMessage": {
    "name": "message topsbot.web.WebFrameMessage [现有Proto]",
    "cat": "probe",
    "loc": "topsbot_webviz/proto/topsbot_web.proto:4",
    "role": "WebViz WS 广播负载（真实源码定义），qa_webviz_probe 直接解析统计。",
    "fields": [
      {
        "name": "channel_id",
        "type": "uint32",
        "val": "0 | 1",
        "note": "支持单路或双路并发渠道区分"
      },
      {
        "name": "timestamp_ns / sequence_id",
        "type": "uint64",
        "val": "单调递增",
        "note": "用于统计连续帧间隔抖动"
      },
      {
        "name": "image",
        "type": "ImagePayload",
        "val": "bytes jpeg + WxH",
        "note": "非空 jpeg 计入真实浏览器呈现帧"
      },
      {
        "name": "overlay",
        "type": "OverlayPayload",
        "val": "targets/classification/seg/ocr",
        "note": "直接核查各 AI 下游叠加渲染数据"
      },
      {
        "name": "stats",
        "type": "SystemStats",
        "val": "StatItem[]",
        "note": "WebViz 自带统计项"
      }
    ]
  },
  "TbPerceptionTargets": {
    "name": "msg tb_det_msgs/TbPerceptionTargets [现有IDL]",
    "cat": "probe",
    "loc": "topsbot_msgs/tb_det_msgs/msg/TbPerceptionTargets.msg:3",
    "role": "topsbot_yolo / facemesh / gesture / ai_infer 核心输出消息契约（空场须发 targets=[] 心跳）。",
    "fields": [
      {
        "name": "header",
        "type": "std_msgs/Header",
        "val": "stamp + frame_id",
        "note": "空场切换时必须持续刷新 stamp"
      },
      {
        "name": "fps",
        "type": "int16",
        "val": "节点自统计 FPS",
        "note": "辅助性能观测字段"
      },
      {
        "name": "perfs",
        "type": "TbPerf[]",
        "val": "preprocess/infer/postprocess ms",
        "note": "各子阶段耗时"
      },
      {
        "name": "targets",
        "type": "TbTarget[]",
        "val": "rois[] + points[](COCO-17)",
        "note": "Pose 用例校验 point.size()==17；空场为 []"
      }
    ]
  },
  "QaMeasureV2": {
    "name": "struct QaMeasureV2 (QA_MEASURE_V2 JSON) [目标扩展]",
    "cat": "protocol",
    "loc": "qa_ros2 <-> CaseRunner 测量契约",
    "role": "所有探针（topic / webviz / service / lerobot）统一落盘到日志的 JSON 块，供 JudgeRegistry 客观判定。",
    "fields": [
      {
        "name": "messages_total / empty",
        "type": "int",
        "val": "300 / 0",
        "note": "基础收发条数与异常空负载计数"
      },
      {
        "name": "first_message_ms / avg_fps",
        "type": "double",
        "val": "182.4ms / 30.2fps",
        "note": "usb_cam 30Hz / PPOCR >=1Hz / CenterPoint >=2Hz"
      },
      {
        "name": "min_keypoints / empty_hb_ok",
        "type": "int / bool",
        "val": "17 / true",
        "note": "topsbot_yolo 姿态关键点与空场不断流契约"
      },
      {
        "name": "ws_preview_fps",
        "type": "double",
        "val": "30.1",
        "note": "WebViz 浏览器端实际收帧 FPS"
      },
      {
        "name": "stderr_matched / exit_code",
        "type": "bool / int",
        "val": "true / !=0",
        "note": "SegFormer 720p 拒收等负例健壮性证据"
      },
      {
        "name": "lerobot_imports_ok",
        "type": "bool",
        "val": "true",
        "note": "LeRobot 纯 Python 运行环境检查通过"
      }
    ]
  },
  "CheckRow": {
    "name": "struct CheckRow [现有]",
    "cat": "engine",
    "loc": "components/test_cases/ros2/CaseRunner.hpp:29",
    "role": "单条 Check 判定行，汇总进 result.json。",
    "fields": [
      {
        "name": "name",
        "type": "std::string",
        "val": "yolo_pose_contract / webviz_ws_fps",
        "note": "判定项名称"
      },
      {
        "name": "verdict",
        "type": "std::string",
        "val": "\"PASS\" | \"FAIL\" | \"SKIP\"",
        "note": "JudgeRegistry 策略产出结论"
      },
      {
        "name": "detail",
        "type": "std::string",
        "val": "\"kps=17/17, empty_hb=true\"",
        "note": "可读事实明细"
      }
    ]
  },
  "SuiteSummary": {
    "name": "struct SuiteSummary [目标新增]",
    "cat": "protocol",
    "loc": "components/test_cases/ros2/ReportWriter.hpp (待实现)",
    "role": "RC1/RC2 与单包回归总报告结构（输出 summary.json + junit.xml + HTML），供张蕾/付海旭发版对表。",
    "fields": [
      {
        "name": "module_filter",
        "type": "std::string",
        "val": "\"all(12)\" | \"topsbot_webviz\"",
        "note": "标明全量或单包补丁范围"
      },
      {
        "name": "counts",
        "type": "pass/fail/xfail/skip",
        "val": "汇总计数器",
        "note": "明确区分 12 保留模块结果与 11 豁免模块"
      },
      {
        "name": "cases",
        "type": "CaseResultEntry[]",
        "val": "per-case result.json ref",
        "note": "挂载每条用例日志与资源峰值"
      }
    ]
  }
};
