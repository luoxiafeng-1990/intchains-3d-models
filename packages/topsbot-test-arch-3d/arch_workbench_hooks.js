// arch_workbench_hooks.js — TopsBot Implemented Workbench Hooks
(function () {
  'use strict';
  window.TAB7_MID_LEGEND_LABEL = '中:ROS2/探针/队列';
  window.TAB7_PURE_DIR_HEADERS = ['/usr/lib/qa_ros2/', '/tmp/qa_ros2_work/', '/opt/tbros/humble/', '/sys/kernel/debug/viplite/'];
  window.TAB7_SO_LIB_META = {
    'librclcpp.so': {
      badge: 'librclcpp.so (Humble)',
      kind: 'so',
      loc: 'qa_ros2/CMakeLists.txt:11',
      desc: '仅链接于 qa_ros2 包内 2 个 C++ 节点；components (qa_cases + webui_server) 严禁链接 librclcpp。'
    },
    'libtopsbot_msgs.so': {
      badge: 'tb_{img,det,ocr,seg,cls}_msgs',
      kind: 'bridge',
      loc: 'qa_ros2/CMakeLists.txt:15-19',
      desc: '承载零拷贝 TbMsg{480,540,1080}P、TbPerceptionTargets 与 OCR/Seg/Cls 消息类型。'
    },
    'librmw_fastrtps_cpp.so': {
      badge: 'FastDDS SHM / DMABUF',
      kind: 'bridge',
      loc: '/dev/shm/fastrtps_*',
      desc: '支撑节点间大容量零拷贝话题传输与 QoS 策略对齐。'
    },
    'libwebsockets.so': {
      badge: 'WebViz WS :9090',
      kind: 'so',
      loc: 'qa_ros2/scripts/qa_webviz_probe.py:35',
      desc: 'qa_webviz_probe.py 直连 WebSocket Canvas 流统计 ws_preview_fps >= 30.0。'
    },
    'libprotobuf.so': {
      badge: 'topsbot_web_pb2 (Proto3)',
      kind: 'bridge',
      loc: 'qa_ros2/scripts/topsbot_web_pb2.py',
      desc: '反序列化 WebFrameMessage（image.jpeg + overlay + stats）。'
    }
  };
  window.TAB7_CALLER_RESOLVER = function (fileObj, chain, activeFk) {
    const srcRec = (activeFk && window.TAB7_FUNC_SOURCES && window.TAB7_FUNC_SOURCES[activeFk]) || null;
    if (chain && chain.origin) return chain.origin;
    if (srcRec && srcRec.origin) return srcRec.origin;
    return { kind: 'userspace_sdk_chain', hasUserspaceApp: true, hasSoChain: false, summary: 'qa_cases --ros2' };
  };
})();
