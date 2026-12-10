// Verified C++ & JSON structs for tps-robot testing
window.PROJECT_STRUCT_CATEGORIES = [{"id": "all", "label": "全部(11)"}, {"id": "runner", "label": "运行引擎(5)"}, {"id": "ros2", "label": "ROS2节点与QoS(4)"}, {"id": "protocol", "label": "协议与用例JSON(2)"}];
window.PROJECT_STRUCT_DEFAULT_CHAIN = ["Ros2Plugin", "CaseRunner", "CaseJsonSpec", "QaCvNode", "QaMeasure"];
window.PROJECT_STRUCT_PRESETS = [{"label": "CLI→引擎→子进程", "chain": ["Ros2Plugin", "CaseRunner", "Child", "SystemPeak", "CheckRow"]}, {"label": "用例JSON↔测量契约", "chain": ["CaseJsonSpec", "QaCvPubNode", "SensorImageMsg", "QaCvNode", "QaMeasure"]}, {"label": "ROS2 订阅与QoS匹配", "chain": ["QaCvNode", "RosQosProfile", "SensorImageMsg"]}];
window.PROJECT_STRUCT_DB = {
  "Ros2Plugin": {
    "name": "class Ros2Plugin : public IOptionPlugin",
    "cat": "runner",
    "loc": "components/test_cases/ros2/Ros2Plugin.hpp:32",
    "role": "CLI 层入口：注册 qa_cases ros2 参数，解析 case.json 路径并调用 CaseRunner::run()。",
    "fields": [
      {
        "name": "case_path_",
        "type": "std::string",
        "val": "\"cv_crop.json\"",
        "note": "--case/-c 相对 --case-dir 的用例 json"
      },
      {
        "name": "case_dir_",
        "type": "std::string",
        "val": "\"/usr/lib/qa_cv\"",
        "note": "--case-dir（回退 QA_CASE_DIR / /proc/self/exe）"
      },
      {
        "name": "workdir_",
        "type": "std::string",
        "val": "\"<case>-<ts>\"",
        "note": "--workdir 运行日志与产物目录"
      },
      {
        "name": "report_path_",
        "type": "std::string",
        "val": "\"result.json\"",
        "note": "--report 另存报告路径"
      },
      {
        "name": "list_cases_",
        "type": "bool",
        "val": "false",
        "note": "--list/-l 列出目录下 *.json"
      },
      {
        "name": "dry_run_",
        "type": "bool",
        "val": "false",
        "note": "--dry-run 仅打印命令不拉起子进程"
      }
    ]
  },
  "CaseRunner": {
    "name": "class CaseRunner",
    "cat": "runner",
    "loc": "components/test_cases/ros2/CaseRunner.hpp:50",
    "role": "用例编排与判定引擎（不链接 rclcpp）：管理 T0-T4 进程组、整机采样与判定输出。",
    "fields": [
      {
        "name": "spec_",
        "type": "nlohmann::json",
        "sub": "CaseJsonSpec",
        "val": "case.json 全量树",
        "key": true
      },
      {
        "name": "base_dir_",
        "type": "std::string",
        "val": "dirName(case_path_)",
        "note": "相对路径解析基准目录"
      },
      {
        "name": "work_dir_",
        "type": "std::string",
        "val": "<case>-<timestamp>",
        "note": "运行日志/params.yaml/result.json 落盘目录"
      },
      {
        "name": "timeout_sec_",
        "type": "double",
        "val": "60.0",
        "note": "用例最大观测总时长上限"
      },
      {
        "name": "start_delay_sec_",
        "type": "double",
        "val": "1.0",
        "note": "Pub/Launch 起后缓冲（等待 DDS 发现）"
      },
      {
        "name": "stop_grace_sec_",
        "type": "int",
        "val": "5",
        "note": "SIGTERM 等待宽限期，超时转 SIGKILL"
      },
      {
        "name": "expect_result_",
        "type": "std::string",
        "val": "\"PASS\" | \"FAIL\"",
        "note": "正例 PASS / 负例 FAIL"
      },
      {
        "name": "pub_cmd_ / launch_cmd_ / sub_cmd_",
        "type": "vector<string>",
        "val": "命令行参数",
        "note": "⚠️ buildCommands() 目前跳过非 string 参数"
      },
      {
        "name": "peak_",
        "type": "SystemPeak",
        "sub": "SystemPeak",
        "val": "整机资源峰值",
        "key": true
      },
      {
        "name": "measure_",
        "type": "nlohmann::json",
        "sub": "QaMeasure",
        "val": "订阅者测量 JSON"
      }
    ]
  },
  "Child": {
    "name": "struct CaseRunner::Child",
    "cat": "runner",
    "loc": "components/test_cases/ros2/CaseRunner.hpp:75",
    "role": "子进程句柄：每个测试节点/launch 使用独立进程组（setpgid(0,0)），保证清理干净。",
    "fields": [
      {
        "name": "pid",
        "type": "pid_t",
        "val": "-1 -> fork()",
        "key": true
      },
      {
        "name": "done",
        "type": "bool",
        "val": "false -> waitpid(WNOHANG)"
      },
      {
        "name": "exit_code",
        "type": "int",
        "val": "WEXITSTATUS / 128+sig"
      },
      {
        "name": "stdout_path",
        "type": "std::string",
        "val": "<work_dir>/{publisher,launch,subscriber}.log"
      }
    ]
  },
  "SystemPeak": {
    "name": "struct SystemPeak",
    "cat": "runner",
    "loc": "components/test_cases/ros2/CaseRunner.hpp:39",
    "role": "整机资源峰值监控快照（对应 CaseRunner::sampleSystem()）。",
    "fields": [
      {
        "name": "disk_percent",
        "type": "double",
        "val": "statvfs(\"/\") 使用率%",
        "note": "limit max_percent"
      },
      {
        "name": "cpu_percent",
        "type": "double",
        "val": "/proc/stat 两次差分%",
        "note": "100*(dt-di)/dt"
      },
      {
        "name": "memory_percent",
        "type": "double",
        "val": "MemTotal - MemAvailable",
        "note": "/proc/meminfo"
      },
      {
        "name": "temperature_celsius",
        "type": "double",
        "val": "thermal_zone0/temp",
        "note": ">1000 自动 /1000"
      }
    ]
  },
  "CheckRow": {
    "name": "struct CheckRow",
    "cat": "runner",
    "loc": "components/test_cases/ros2/CaseRunner.hpp:32",
    "role": "单项检查结论条目，最终写入 result.json[\"checks\"].",
    "fields": [
      {
        "name": "name",
        "type": "std::string",
        "val": "content / min_messages / first_msg_time / avg_msg_interval / ssim / cpu..."
      },
      {
        "name": "verdict",
        "type": "std::string",
        "val": "\"PASS\" | \"FAIL\" | \"SKIP\"",
        "key": true
      },
      {
        "name": "detail",
        "type": "std::string",
        "val": "\"101 frame(s), 0 empty...\""
      }
    ]
  },
  "CaseJsonSpec": {
    "name": "case.json 用例契约 Schema v1",
    "cat": "protocol",
    "loc": "topsbot_cc/.../cases/cv_crop/cv_crop.json",
    "role": "声明前置脚本、输入发布者、被测 launch、测试订阅者、产物校验与系统门禁。",
    "fields": [
      {
        "name": "case",
        "type": "Object",
        "val": "name / timeout_sec / start_delay_sec / expect_result",
        "key": true
      },
      {
        "name": "precondition.source",
        "type": "string[]",
        "val": "[\"/opt/ros/humble/setup.bash\", \"/opt/tbros/humble/setup.bash\"]"
      },
      {
        "name": "publisher1",
        "type": "Object?",
        "sub": "QaCvPubNode",
        "val": "topic / file_path / binary / params{rate_hz, loop, publish_empty}"
      },
      {
        "name": "launch",
        "type": "Object",
        "val": "package / file / params_file / params"
      },
      {
        "name": "subscriber1",
        "type": "Object?",
        "sub": "QaCvNode",
        "val": "publisher(话题) / binary / criterion{min_messages, timeout_sec...}"
      },
      {
        "name": "artifact",
        "type": "Object?",
        "val": "dir / expect_file / min_bytes (离线 file_cli 用例)"
      },
      {
        "name": "system_criterion",
        "type": "Object",
        "sub": "SystemPeak",
        "val": "collect_interval_sec / disk / cpu / memory / temperature"
      }
    ]
  },
  "QaCvNode": {
    "name": "class QaCv : public rclcpp::Node",
    "cat": "ros2",
    "loc": "topsbot_cc/.../qa_cv/src/qa_cv.cpp:159",
    "role": "测试订阅者节点：只收消息与写测量 JSON，不做 PASS/FAIL 判定。",
    "fields": [
      {
        "name": "topic_",
        "type": "std::string",
        "val": "\"/image_cv_out\"",
        "note": "订阅的被测输出话题"
      },
      {
        "name": "observe_sec_",
        "type": "int64_t",
        "val": "10 (param timeout_sec)",
        "note": "从建订阅起算（非首帧到达）"
      },
      {
        "name": "qos (参数已实现)",
        "type": "rclcpp::QoS",
        "sub": "RosQosProfile",
        "val": "qos_depth=10, qos_reliability, qos_durability",
        "key": true
      },
      {
        "name": "sub_",
        "type": "Subscription<Image>::SharedPtr",
        "sub": "SensorImageMsg",
        "val": "绑定 on_image() 回调"
      },
      {
        "name": "timer_",
        "type": "TimerBase::SharedPtr",
        "val": "100ms wall_timer -> on_tick()"
      },
      {
        "name": "window_completed_ / closed_early_",
        "type": "bool",
        "val": "窗口完成标志",
        "note": "SIGTERM 提前打断时写 closed_early=true"
      }
    ]
  },
  "QaCvPubNode": {
    "name": "class QaCvPub : public rclcpp::Node",
    "cat": "ros2",
    "loc": "topsbot_cc/.../qa_cv/src/qa_cv_pub.cpp:173",
    "role": "测试发布者节点：目录 jpg 回放或空帧发送，替代真实相机输入。",
    "fields": [
      {
        "name": "topic_",
        "type": "std::string",
        "val": "\"/image_raw\""
      },
      {
        "name": "file_path_",
        "type": "std::string",
        "val": "jpg 目录"
      },
      {
        "name": "rate_hz_",
        "type": "int64_t",
        "val": "10 (需 CaseRunner 传参修复)"
      },
      {
        "name": "loop_ / publish_empty_",
        "type": "bool",
        "val": "true / false(空帧负例)"
      },
      {
        "name": "pub_",
        "type": "Publisher<Image>::SharedPtr",
        "sub": "SensorImageMsg",
        "val": "QoS(KeepLast(depth), reliable, volatile)"
      }
    ]
  },
  "QaMeasure": {
    "name": "QA_MEASURE_BEGIN .. END JSON 协议",
    "cat": "protocol",
    "loc": "qa_cv.cpp:338-366 / CaseRunner.cpp:580",
    "role": "节点层与运行引擎之间唯一的跨进程测量数据契约。",
    "fields": [
      {
        "name": "messages_total / messages_empty",
        "type": "size_t",
        "val": "总接收帧数 / data 为空帧数",
        "key": true
      },
      {
        "name": "first_message_ms",
        "type": "double",
        "val": "从建订阅到首帧到达耗时 (ms)"
      },
      {
        "name": "avg/min/max_interval_ms + jitter_ms",
        "type": "double",
        "val": "帧间到达间隔统计与标准差"
      },
      {
        "name": "width / height / encoding / bytes",
        "type": "uint32/string",
        "val": "帧元数据（用于校验分辨率/格式）"
      },
      {
        "name": "content_checksum / content_stable",
        "type": "string/bool",
        "val": "FNV-1a 32位校验和与是否恒定"
      },
      {
        "name": "closed_early",
        "type": "bool",
        "val": "是否在观测窗口结束前被中断"
      }
    ]
  },
  "SensorImageMsg": {
    "name": "sensor_msgs::msg::Image (vs TbMsg*)",
    "cat": "ros2",
    "loc": "topsbot_msgs / sensor_msgs",
    "role": "当前 qa_cv 仅支持标准 Image；实际系统还需扩展零拷贝 TbMsg* 与 AI 结果消息。",
    "fields": [
      {
        "name": "header.stamp / frame_id",
        "type": "builtin_interfaces/Time",
        "val": "SYS-PERF-01 用于端到端时延差"
      },
      {
        "name": "width / height / encoding",
        "type": "uint32 / string",
        "val": "nv12 | rgb8 | jpeg | yuv420"
      },
      {
        "name": "data[] / phys_addr (TbMsg)",
        "type": "uint8[] / uint64",
        "val": "SHM phys_addr=0 vs DMABUF phys_addr!=0",
        "key": true
      }
    ]
  },
  "RosQosProfile": {
    "name": "DDS QoS Profile (Humble 匹配规则)",
    "cat": "ros2",
    "loc": "Topsbot测试方案 §3 & §6",
    "role": "决定节点通信能否建连与抗丢帧策略（14项节点 QoS 用例核心）。",
    "fields": [
      {
        "name": "reliability",
        "type": "RELIABLE | BEST_EFFORT",
        "val": "BEST_EFFORT 发 + RELIABLE 订 = 不通!",
        "key": true
      },
      {
        "name": "durability",
        "type": "VOLATILE | TRANSIENT_LOCAL",
        "val": "TRANSIENT_LOCAL 支持新订阅收历史消息"
      },
      {
        "name": "history / depth",
        "type": "KEEP_LAST(N) | KEEP_ALL",
        "val": "SensorDataQoS 为 KeepLast(5), webviz (10)"
      },
      {
        "name": "deadline / lifespan / liveliness",
        "type": "Duration / Policy",
        "val": "超时触发 missed / 历史过期 / 失活检测"
      },
      {
        "name": "partition",
        "type": "string[]",
        "val": "订阅者与发布者分区取交集才通"
      }
    ]
  }
};
