// tps_workbench_hooks.js — TPS-Robot ROS2 Testing Tab 7 Domain Hooks (for unified v42 tab7_workbench_3d.js)
(function () {
  'use strict';

  window.TAB7_MID_LEGEND_LABEL = '中:ROS2/QoS/队列';
  if (!window.TAB7_PURE_DIR_HEADERS) {
    window.TAB7_PURE_DIR_HEADERS = ['/usr/lib/qa_cv/', '<work_dir>/', '/opt/tbros/humble/'];
  }
  window.TAB7_SO_LIB_META = {
    'librclcpp.so': {
      badge: 'librclcpp.so (Humble)',
      kind: 'so',
      loc: 'topsbot_ws/tools/packages/qa_cv/CMakeLists.txt',
      desc: 'ROS2 Humble C++ 客户端库：仅供 topsbot_ws qa_cv/qa_cv_pub 订阅与发布测试帧使用，components CaseRunner 不链接之。'
    },
    'libsensor_msgs__rosidl_typesupport_cpp.so': {
      badge: 'libsensor_msgs (DDS IDL)',
      kind: 'bridge',
      loc: 'topsbot_ws/tools/packages/qa_cv/src/qa_cv.cpp:162',
      desc: 'sensor_msgs::msg::Image 类型支撑库，用于跨进程/FastDDS 传输测试图像帧与 checksum 测量。'
    },
    'librmw_fastrtps_cpp.so': {
      badge: 'librmw_fastrtps_cpp.so (DDS)',
      kind: 'bridge',
      loc: 'RMW_FASTRTPS_USE_QOS_FROM_XML',
      desc: 'FastDDS RMW 实现层：负责 BEST_EFFORT / RELIABLE / TRANSIENT_LOCAL QoS 匹配与 SHM 零拷贝通道。'
    }
  };

  window.TAB7_DERIVE_OBJECTS = function (srcRec) {
    if (!srcRec || !Array.isArray(srcRec.lines)) return [];
    const code = srcRec.lines.map(r => r[1]).join('\n');
    const loc = `${srcRec.file}:${srcRec.line}`;
    const out = [];
    const pushIf = (re, op, cat, name, detail) => {
      if (re.test(code) && !out.some(x => x.name === name)) {
        out.push({ op, cat, name, detail, loc });
      }
    };
    pushIf(/\b(spawn|fork|exec|setpgid)\b/, '+', 'PROC', 'fork+setpgid 独立进程组', `${srcRec.fn}() 创建受控 ROS2 测试子进程组`);
    pushIf(/\b(stopChild|killpg|SIGTERM|SIGKILL)\b/, '-', 'PROC', 'killpg 逆序停子进程', `${srcRec.fn}() Sub->Launch->Pub 逆序回收`);
    pushIf(/\b(create_subscription|create_publisher|rclcpp::QoS)\b/, '+', 'ROS2', '创建 DDS Pub/Sub 与 QoS', `${srcRec.fn}() 构造 KeepLast/Reliability/Durability`);
    pushIf(/\b(sampleSystem|readMeasurements|watch)\b/, '~', 'STAT', '采样/读取 QA_MEASURE', `${srcRec.fn}() 统计系统峰值与帧测量块`);
    pushIf(/\b(judgeMessages|judgeSystem|expect_result)\b/, '?', 'JUDGE', '核对 criterion 与 expect', `${srcRec.fn}() 输出 PASS/FAIL/SKIP 与退出码`);
    pushIf(/\b(cleanArtifact|makeDirs|write_measurements)\b/, '~', 'FS', 'work_dir/log/result.json', `${srcRec.fn}() 清理或写出落盘报告`);
    return out.slice(0, 5);
  };
})();
