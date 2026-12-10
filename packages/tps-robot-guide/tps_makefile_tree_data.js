// Verified build & git provenance tree for tps-robot testing
window.MAKEFILE_BUILD_TREE_DATA = {
  "topCollectorId": "board_deploy",
  "profile": {
    "product": "TPS-Robot 双仓协同测试体系 (components + topsbot_cc)",
    "gitBase": "components@origin/feat-ros2 (dc91779) + topsbot_cc@origin/test-ros2 (7b68f15)"
  },
  "meta": {
    "totalCompiled": 11,
    "totalGray": 3,
    "provCounts": {
      "upstream": 2,
      "modified": 3,
      "added": 9
    }
  },
  "collectors": [
    {
      "id": "qa_cases_bin",
      "title": "qa_cases (components)",
      "shortTitle": "qa_cases\n(纯POSIX运行引擎)",
      "badge": "无 rclcpp 依赖",
      "color": 3718648,
      "parent": "board_deploy",
      "loc": "components/Makefile.am:112",
      "desc": "Buildroot autotools 编译，仅链接 pthread/tacosys/log4cplus/ffmpeg/opencv，不链接 ROS2！"
    },
    {
      "id": "qa_cv_pkg",
      "title": "qa_cv 包 (topsbot_cc)",
      "shortTitle": "qa_cv 包\n(/usr/lib/qa_cv/)",
      "badge": "ament_cmake + rclcpp",
      "color": 1096065,
      "parent": "board_deploy",
      "loc": "topsbot_cc/.../qa_cv/CMakeLists.txt",
      "desc": "ROS2 colcon 编译 qa_cv/qa_cv_pub 可执行程序，并把 cases/*/*.json|yaml 扁平安装到 /usr/lib/qa_cv/。"
    },
    {
      "id": "board_deploy",
      "title": "板上执行现场 (/usr/lib/qa_cv/)",
      "shortTitle": "板端运行闭环\n(qa_cases ros2)",
      "topPill": "双仓合流运行时",
      "topSubPill": "qa_cases ros2 --case-dir /usr/lib/qa_cv",
      "kvSummary": "qa_cases + qa_cv + qa_cv_pub + *.json/*.yaml",
      "code": "qa_cases ros2 --case-dir /usr/lib/qa_cv --case cv_crop.json",
      "badge": "交付运行现场",
      "color": 16498468,
      "parent": null,
      "loc": "components/test_cases/ros2/README.md:149",
      "desc": "板上执行 qa_cases ros2 即串联两个仓库产出的二进制与用例描述文件。"
    }
  ],
  "dirs": [
    {
      "id": "comp_ros2_dir",
      "name": "components/test_cases/ros2/ (运行层)",
      "collector": "qa_cases_bin",
      "defaultExpanded": true,
      "makefile": "components/Makefile.am · components.mk",
      "trigger": "origin/feat-ros2 新增插件，接入 PluginFactory.cpp:79；注意 check-sysroot:315 误查 rclcpp 待移除。",
      "files": [
        {
          "name": "test_cases/ros2/Ros2Plugin.hpp",
          "short": "Ros2Plugin.hpp",
          "obj": "Ros2Plugin.o",
          "shortObj": "Ros2Plugin.o",
          "compiled": true,
          "collector": "qa_cases_bin",
          "prov": "added",
          "gitDiff": "dc91779 新增",
          "mkLine": "Makefile.am:160",
          "cfg": "IOptionPlugin",
          "defLine": "feat-ros2 新增",
          "note": "CLI 选项类定义"
        },
        {
          "name": "test_cases/ros2/Ros2Plugin.cpp",
          "short": "Ros2Plugin.cpp",
          "obj": "Ros2Plugin.o",
          "shortObj": "Ros2Plugin.o",
          "compiled": true,
          "collector": "qa_cases_bin",
          "prov": "added",
          "gitDiff": "dc91779 新增",
          "mkLine": "Makefile.am:160",
          "cfg": "CLI11",
          "defLine": "feat-ros2 新增",
          "note": "解析 --case 并调度 CaseRunner"
        },
        {
          "name": "test_cases/ros2/CaseRunner.hpp",
          "short": "CaseRunner.hpp",
          "obj": "CaseRunner.o",
          "shortObj": "CaseRunner.o",
          "compiled": true,
          "collector": "qa_cases_bin",
          "prov": "added",
          "gitDiff": "dc91779 新增",
          "mkLine": "Makefile.am:161",
          "cfg": "POSIX fork/proc",
          "defLine": "feat-ros2 新增",
          "note": "Child / SystemPeak / CheckRow 声明"
        },
        {
          "name": "test_cases/ros2/CaseRunner.cpp",
          "short": "CaseRunner.cpp",
          "obj": "CaseRunner.o",
          "shortObj": "CaseRunner.o",
          "compiled": true,
          "collector": "qa_cases_bin",
          "prov": "added",
          "gitDiff": "dc91779 新增 (含 L265/L281 非string Bug)",
          "mkLine": "Makefile.am:161",
          "cfg": "990 lines",
          "defLine": "feat-ros2 新增",
          "note": "T0-T4 核心执行引擎"
        },
        {
          "name": "test_cases/common/PluginFactory.cpp",
          "short": "PluginFactory.cpp",
          "obj": "PluginFactory.o",
          "shortObj": "PluginFactory.o",
          "compiled": true,
          "collector": "qa_cases_bin",
          "prov": "modified",
          "gitDiff": "dc91779 +4行注册 ros2",
          "mkLine": "Makefile.am:141",
          "cfg": "kPlugins[]",
          "defLine": "feat-ros2 修改",
          "note": "注册 ros2 -> makePlugin<Ros2Plugin>"
        },
        {
          "name": "Makefile.am & components.mk",
          "short": "Makefile.am",
          "obj": "autotools",
          "shortObj": "check-sysroot⚠️",
          "compiled": true,
          "collector": "qa_cases_bin",
          "prov": "modified",
          "gitDiff": "dc91779 修改 (L315 残留 rclcpp 检查)",
          "mkLine": "Makefile.am:315",
          "cfg": "NO ROS2_LIBS",
          "defLine": "feat-ros2 修改",
          "note": "主二进制不链 rclcpp"
        }
      ]
    },
    {
      "id": "cc_qacv_dir",
      "name": "topsbot_cc/.../qa_cv/ (节点与用例层)",
      "collector": "qa_cv_pkg",
      "defaultExpanded": true,
      "makefile": "qa_cv/CMakeLists.txt (C++17 + ament)",
      "trigger": "origin/test-ros2 新增 ROS2 包，由 colcon 编译安装进 /usr/lib/qa_cv/。",
      "files": [
        {
          "name": "src/qa_cv.cpp",
          "short": "qa_cv.cpp",
          "obj": "qa_cv (bin)",
          "shortObj": "qa_cv",
          "compiled": true,
          "collector": "qa_cv_pkg",
          "prov": "added",
          "gitDiff": "7b68f15 新增 (411行)",
          "mkLine": "CMakeLists:17",
          "cfg": "rclcpp + sensor_msgs",
          "defLine": "test-ros2 新增",
          "note": "通用 Image 订阅者，支持 QoS 参数与 QA_MEASURE 输出"
        },
        {
          "name": "src/qa_cv_pub.cpp",
          "short": "qa_cv_pub.cpp",
          "obj": "qa_cv_pub (bin)",
          "shortObj": "qa_cv_pub",
          "compiled": true,
          "collector": "qa_cv_pkg",
          "prov": "added",
          "gitDiff": "7b68f15 新增 (352行)",
          "mkLine": "CMakeLists:21",
          "cfg": "rclcpp + sensor_msgs",
          "defLine": "test-ros2 新增",
          "note": "jpg 回放 / publish_empty 空帧发布者"
        },
        {
          "name": "cases/cv_crop + cv_crop_b + cv_file_cli",
          "short": "正例 & 离线用例 (3)",
          "obj": "json + yaml",
          "shortObj": "cases/*.json",
          "compiled": true,
          "collector": "qa_cv_pkg",
          "prov": "added",
          "gitDiff": "7b68f15 新增",
          "mkLine": "CMakeLists:45",
          "cfg": "expect=PASS",
          "defLine": "test-ros2 新增",
          "note": "安装到 lib/qa_cv/"
        },
        {
          "name": "cases/cv_no_input + cv_empty_input",
          "short": "负例用例 (2)",
          "obj": "json + yaml",
          "shortObj": "expect=FAIL",
          "compiled": true,
          "collector": "qa_cv_pkg",
          "prov": "added",
          "gitDiff": "7b68f15 新增 (cv_no_input /opt/tbors⚠️)",
          "mkLine": "CMakeLists:45",
          "cfg": "expect=FAIL",
          "defLine": "test-ros2 新增",
          "note": "钉住无输入/空帧行为"
        },
        {
          "name": "main.py",
          "short": "main.py (Python原型)",
          "obj": "旧运行层原型",
          "shortObj": "main.py (备用)",
          "compiled": false,
          "collector": "qa_cv_pkg",
          "prov": "added",
          "gitDiff": "7b68f15 (已由 C++ CaseRunner 替代)",
          "mkLine": "CMakeLists:31",
          "cfg": "779 lines",
          "defLine": "test-ros2 原型",
          "note": "功能与 components/CaseRunner 同构"
        }
      ]
    },
    {
      "id": "upstream_other_dir",
      "name": "不进此框架 / 其它分支参考",
      "collector": "board_deploy",
      "defaultExpanded": false,
      "makefile": "单独 SDK 测试 / SOP 文档",
      "trigger": "OpenCV RVV / Eigen / OpenBLAS / OpenVML / BSP Firmware 不进 qa_cases ros2。",
      "files": [
        {
          "name": "topsbot_scenario_test/sop/SOP.md",
          "short": "SOP.md (47条场景)",
          "obj": "文档基线",
          "shortObj": "47条 SOP",
          "compiled": false,
          "collector": "board_deploy",
          "prov": "upstream",
          "gitDiff": "dev@7add6a2",
          "mkLine": "SOP.md",
          "cfg": "TST_CFG",
          "defLine": "真机基准",
          "note": "V0.6 46 PASS / 1 FAIL"
        },
        {
          "name": "topsbot_cc/camera_1080p.sdf",
          "short": "camera_1080p.sdf",
          "obj": "Gazebo SDF",
          "shortObj": "仿真世界",
          "compiled": false,
          "collector": "board_deploy",
          "prov": "added",
          "gitDiff": "7b68f15",
          "mkLine": "Gazebo",
          "cfg": "317 lines",
          "defLine": "仿真参考",
          "note": "Gazebo 物理世界传感器模型"
        }
      ]
    }
  ]
};
