// Target Implementation Build & Module Scope Tree
window.MAKEFILE_BUILD_TREE_DATA = {
  "topCollectorId": "target_deploy",
  "profile": {
    "product": "TopsBot 自动化测试底座 · 目标实现构建与文件布局 (Dec-8 定稿)",
    "gitBase": "components(dev+feat-ros2) + qa_ros2(原qa_cv升级) + 12套原子用例"
  },
  "meta": {
    "totalCompiled": 15,
    "totalGray": 3,
    "provCounts": {
      "upstream": 3,
      "modified": 5,
      "added": 10
    }
  },
  "collectors": [
    {
      "id": "qa_cases_target",
      "title": "qa_cases & webui_server (components 双二进制共用 PluginFactory)",
      "shortTitle": "qa_cases + webui_server\n(双目标共用 PluginFactory)",
      "badge": "零 rclcpp · 复用 SysSnap",
      "color": 3718648,
      "parent": "target_deploy",
      "loc": "components/Makefile.am:102-177",
      "desc": "Makefile.am 双挂 qa_cases_SOURCES 与 webui_server_SOURCES，链接 libcomponents.la (SystemSnapshot/Logger)，并清除 feat-ros2 遗留的 check-sysroot librclcpp 误查。"
    },
    {
      "id": "qa_ros2_pkg",
      "title": "qa_ros2 ROS2 探针与用例库 (topsbot_ws)",
      "shortTitle": "qa_ros2 包\n(多型探针 + 12套用例)",
      "badge": "ament_cmake + rclcpp",
      "color": 1096065,
      "parent": "target_deploy",
      "loc": "topsbot_ws/tools/packages/qa_ros2/",
      "desc": "基于原 qa_cv 演进：提供 qa_media_pub / qa_topic_probe / qa_webviz_probe.py / qa_srv_probe.py / qa_lerobot_env.py 与 12 模块用例 JSON。"
    },
    {
      "id": "tps_fixtures",
      "title": "tps-test 固定测试素材库",
      "shortTitle": "tps-test 素材\n(视频/图片/点云)",
      "badge": "零硬件依赖输入",
      "color": 16153867,
      "parent": "target_deploy",
      "loc": "tps-test/data/ros2_fixtures/",
      "desc": "存放预录制视频流(YOLO/WebViz)、图文库(OCR/MobileNet/SegFormer/FaceMesh)、固定点云(CenterPoint)，替代真实外设。"
    },
    {
      "id": "target_deploy",
      "title": "RC1/RC2 板端自动化执行现场",
      "shortTitle": "自动化跑批现场\n(qa_cases ros2 --suite)",
      "topPill": "全量 12 模块 & 单包补丁复用同一套底座",
      "topSubPill": "qa_cases ros2 --module webviz | --suite rc1",
      "kvSummary": "qa_cases + qa_ros2 + tps-test -> summary.json / junit.xml",
      "code": "qa_cases ros2 --case-dir /usr/lib/qa_ros2/cases --suite rc1 --junit /tmp/rc1.xml",
      "badge": "最终交付产物",
      "color": 16498468,
      "parent": null,
      "loc": "Dec-8 会审定稿目标架构",
      "desc": "张蕾可一鍵跑 12 个保留模块，或单发补丁时只 --module <pkg> 跑单一插件目录并产出报告。"
    }
  ],
  "dirs": [
    {
      "id": "comp_ros2_dir",
      "name": "components (双目标挂载 + 模式对齐)",
      "collector": "qa_cases_target",
      "defaultExpanded": true,
      "makefile": "components/Makefile.am",
      "trigger": "对齐 dev(含 sys 的 13 插件)：qa_cases 与 webui_server 双挂载 ros2/*.cpp，复用 SystemSnapshotCollector，仿 SysSuite + OpencvOpRegistry。",
      "files": [
        {
          "name": "Makefile.am + PluginFactory.cpp",
          "short": "Makefile.am+Factory",
          "obj": "双目标/#14",
          "shortObj": "qa_cases+webui #14",
          "compiled": true,
          "collector": "qa_cases_target",
          "prov": "modified",
          "gitDiff": "双挂+删误检",
          "mkLine": "Makefile.am:128,171",
          "cfg": "UTILITY #14",
          "defLine": "继sys后注册ros2",
          "note": "同步写入 qa_cases_SOURCES 与 webui_server_SOURCES；删 ROS2_CPPFLAGS 与 check-sysroot rclcpp 误查"
        },
        {
          "name": "test_cases/ros2/Ros2Plugin.hpp/.cpp",
          "short": "Ros2Plugin.{hpp,cpp}",
          "obj": "Ros2Plugin.o",
          "shortObj": "Ros2Plugin.o",
          "compiled": true,
          "collector": "qa_cases_target",
          "prov": "modified",
          "gitDiff": "禁--json/用--report",
          "mkLine": "Makefile.am",
          "cfg": "CLI11",
          "defLine": "--suite/--module/--report",
          "note": "Thin Plugin；避开 GlobalCliOptions 吞掉 --json，改用 --report/-r/--junit"
        },
        {
          "name": "test_cases/ros2/Ros2Suite.cpp",
          "short": "Ros2Suite.cpp",
          "obj": "Ros2Suite.o",
          "shortObj": "Ros2Suite.o",
          "compiled": true,
          "collector": "qa_cases_target",
          "prov": "added",
          "gitDiff": "仿 test_cases/sys/SysSuite",
          "mkLine": "Makefile.am",
          "cfg": "NEW",
          "defLine": "12模块批量+Result契约",
          "note": "对齐 SysSuite 分层并末尾输出 Result: PASSED/FAILED"
        },
        {
          "name": "test_cases/ros2/CaseRunner.hpp/.cpp",
          "short": "CaseRunner.{hpp,cpp}",
          "obj": "CaseRunner.o",
          "shortObj": "CaseRunner.o",
          "compiled": true,
          "collector": "qa_cases_target",
          "prov": "modified",
          "gitDiff": "修参+复用SysSnap",
          "mkLine": "Makefile.am",
          "cfg": "POSIX",
          "defLine": "修L261/328 + 复用NPU快照",
          "note": "删自造 CPU/Mem 代码，改复用 perf::SystemSnapshotCollector (CPU/Mem/NPU) 与 log4cplus"
        },
        {
          "name": "test_cases/ros2/JudgeRegistry.cpp",
          "short": "JudgeRegistry.cpp",
          "obj": "JudgeRegistry.o",
          "shortObj": "JudgeRegistry.o",
          "compiled": true,
          "collector": "qa_cases_target",
          "prov": "added",
          "gitDiff": "仿 OpencvOpRegistry",
          "mkLine": "Makefile.am",
          "cfg": "NEW",
          "defLine": "显式注册策略表",
          "note": "registerBuiltinJudges() 显式注册 Pose/OCR/WebViz/Srv/Env 判定策略"
        },
        {
          "name": "test_cases/ros2/ReportWriter.cpp",
          "short": "ReportWriter.cpp",
          "obj": "ReportWriter.o",
          "shortObj": "ReportWriter.o",
          "compiled": true,
          "collector": "qa_cases_target",
          "prov": "added",
          "gitDiff": "全新规划实现",
          "mkLine": "Makefile.am",
          "cfg": "NEW",
          "defLine": "JSON/JUnit/HTML",
          "note": "导出发版对表总结报告"
        }
      ]
    },
    {
      "id": "qa_ros2_dir",
      "name": "qa_ros2/src & scripts (多协议探针)",
      "collector": "qa_ros2_pkg",
      "defaultExpanded": true,
      "makefile": "qa_ros2/CMakeLists.txt",
      "trigger": "由原 qa_cv 演进升级，覆蓋话题/流媒体/WebViz/Service/Python 环境五类测试接口。",
      "files": [
        {
          "name": "src/qa_media_pub.cpp",
          "short": "qa_media_pub.cpp",
          "obj": "qa_media_pub",
          "shortObj": "qa_media_pub",
          "compiled": true,
          "collector": "qa_ros2_pkg",
          "prov": "modified",
          "gitDiff": "由 qa_cv_pub 扩展",
          "mkLine": "CMakeLists.txt",
          "cfg": "rclcpp",
          "defLine": "JPG/Video/PCD/Empty",
          "note": "发固定视频帧与点云流，代替真机相机/雷达"
        },
        {
          "name": "src/qa_topic_probe.cpp",
          "short": "qa_topic_probe.cpp",
          "obj": "qa_topic_probe",
          "shortObj": "qa_topic_probe",
          "compiled": true,
          "collector": "qa_ros2_pkg",
          "prov": "modified",
          "gitDiff": "由 qa_cv 扩展",
          "mkLine": "CMakeLists.txt",
          "cfg": "tb_*_msgs",
          "defLine": "9类消息+完整QoS",
          "note": "订阅 Image/TbMsg*/Det/Ocr/Seg/Cls/PC2，输出 QA_MEASURE_V2"
        },
        {
          "name": "scripts/qa_webviz_probe.py",
          "short": "qa_webviz_probe.py",
          "obj": "webviz_probe",
          "shortObj": "webviz_probe",
          "compiled": true,
          "collector": "qa_ros2_pkg",
          "prov": "added",
          "gitDiff": "Dec-8 必增",
          "mkLine": "setup/install",
          "cfg": "proto3+ws",
          "defLine": ":9090 WS 30fps 门禁",
          "note": "实测浏览器端推送帧率，弃用 ros2 topic hz"
        },
        {
          "name": "scripts/qa_srv_param_probe.py",
          "short": "qa_srv_param_probe.py",
          "obj": "srv_probe",
          "shortObj": "srv_probe",
          "compiled": true,
          "collector": "qa_ros2_pkg",
          "prov": "added",
          "gitDiff": "Dec-8 必增",
          "mkLine": "setup/install",
          "cfg": "rclpy",
          "defLine": "Service & 枚举拦截",
          "note": "usb_cam /set_capture 与 segformer 720p 参数拒收"
        },
        {
          "name": "scripts/qa_lerobot_env.py",
          "short": "qa_lerobot_env.py",
          "obj": "lerobot_probe",
          "shortObj": "lerobot_probe",
          "compiled": true,
          "collector": "qa_ros2_pkg",
          "prov": "added",
          "gitDiff": "Dec-8 评论#2/#27",
          "mkLine": "setup/install",
          "cfg": "python3",
          "defLine": "纯环境可行性检查",
          "note": "仅验 python 导入/依赖/脚本可起，不接机械臂"
        }
      ]
    },
    {
      "id": "cases_keep_dir",
      "name": "cases/ (12 个保留模块原子 JSON)",
      "collector": "qa_ros2_pkg",
      "defaultExpanded": true,
      "makefile": "install -> /usr/lib/qa_ros2/cases/",
      "trigger": "严格 1 功能 = 1 .json，按模块分目录存放，支持 --module 单包运行。",
      "files": [
        {
          "name": "cases/topsbot_usb_cam/*.json (30Hz WebViz)",
          "short": "usb_cam/*.json",
          "obj": "cam_cases",
          "shortObj": "30fps+实际格式",
          "compiled": true,
          "collector": "qa_ros2_pkg",
          "prov": "added",
          "gitDiff": "会审调整",
          "mkLine": "cases/",
          "cfg": "30fps门禁",
          "defLine": "按实采相机精简格式",
          "note": "采购30fps相机+WebViz门禁"
        },
        {
          "name": "cases/topsbot_yolo/*.json (原_det已换)",
          "short": "yolo/*.json",
          "obj": "yolo_cases",
          "shortObj": "Pose17点+空场",
          "compiled": true,
          "collector": "qa_ros2_pkg",
          "prov": "added",
          "gitDiff": "旧包替换+Pose",
          "mkLine": "cases/",
          "cfg": "topsbot_yolo",
          "defLine": "固定视频+COCO17+空场",
          "note": "仅验输入输出正确，不验算法精度"
        },
        {
          "name": "cases/{cv,codec,ai_infer,webviz}/*.json",
          "short": "cv+codec+ai+webviz",
          "obj": "core_cases",
          "shortObj": "核心自研 4 模块",
          "compiled": true,
          "collector": "qa_ros2_pkg",
          "prov": "added",
          "gitDiff": "cv仅测已实现",
          "mkLine": "cases/",
          "cfg": "保留",
          "defLine": "topsbot_cv 仅测现有功能",
          "note": "支持 webviz 单包补丁触发"
        },
        {
          "name": "cases/{segformer,ppocr,mobilenet,kp,cp,lerobot}/*.json",
          "short": "ai_nodes+lerobot",
          "obj": "ai_cases",
          "shortObj": "其余 6 保留模块",
          "compiled": true,
          "collector": "qa_ros2_pkg",
          "prov": "added",
          "gitDiff": "ppocr降1Hz/720p负例",
          "mkLine": "cases/",
          "cfg": "固定素材",
          "defLine": "固定图片/点云+环境",
          "note": "ppocr>=1Hz；segformer 720p 负例；centerpoint 用固定点云"
        }
      ]
    },
    {
      "id": "exempt_gray_dir",
      "name": "exempt/ (11 豁免/裁撤模块 · 本期不建灰显)",
      "collector": "qa_ros2_pkg",
      "defaultExpanded": false,
      "makefile": "会审拍板跳过",
      "trigger": "外设/第三方/未上线/已淡化/非Bot专项：不编入自动化用例集。",
      "files": [
        {
          "name": "orbbec / berxel / lidar / imu / whisper",
          "short": "3D相机/雷达/IMU/语音",
          "obj": "skip",
          "shortObj": "外设全豁免",
          "compiled": false,
          "collector": "qa_ros2_pkg",
          "prov": "upstream",
          "gitDiff": "Dec-8 豁免",
          "mkLine": "N/A",
          "cfg": "EXEMPT",
          "defLine": "无硬件/原厂包",
          "note": "由场景/临港手工文档验证可用即可"
        },
        {
          "name": "hand_det_mediapipe / fastdds / bag_gazebo",
          "short": "handUI/fastdds/gazebo",
          "obj": "skip",
          "shortObj": "淡化与重复裁撤",
          "compiled": false,
          "collector": "qa_ros2_pkg",
          "prov": "upstream",
          "gitDiff": "Dec-8 裁撤",
          "mkLine": "N/A",
          "cfg": "DROP",
          "defLine": "不重复测或已淡化",
          "note": "评论 #5/#22/#23 明确不测"
        },
        {
          "name": "moveit_so101 / ros_benchmark / Motor / RVV_Zoo",
          "short": "so101/bench/Motor/RVV",
          "obj": "skip",
          "shortObj": "未上线/非Bot专项",
          "compiled": false,
          "collector": "qa_ros2_pkg",
          "prov": "upstream",
          "gitDiff": "Dec-8 裁撤",
          "mkLine": "N/A",
          "cfg": "DROP",
          "defLine": "未发版或标准SDK范畴",
          "note": "评论 #24/#25/#26/#28 明确不测"
        }
      ]
    }
  ]
};
