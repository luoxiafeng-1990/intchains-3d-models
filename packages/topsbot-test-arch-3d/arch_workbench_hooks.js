// arch_workbench_hooks.js — TopsBot Target Implementation Workbench Hooks
(function () {
  'use strict';
  window.TAB7_MID_LEGEND_LABEL = '中:ROS2/探针/队列';
  window.TAB7_PURE_DIR_HEADERS = ['/usr/lib/qa_ros2/', '/tmp/qa_runs/', '/opt/tbros/humble/'];
  window.TAB7_SO_LIB_META = {
    'librclcpp.so': {
      badge: 'librclcpp.so (Humble)',
      kind: 'so',
      loc: 'qa_ros2/CMakeLists.txt',
      desc: '仅供 topsbot_ws qa_ros2 探针编译链接；components 侧 qa_cases 保持零 ROS 依赖。'
    },
    'libtopsbot_msgs.so': {
      badge: 'tb_{img,det,ocr,seg,cls}_msgs',
      kind: 'bridge',
      loc: 'topsbot_msgs/',
      desc: 'TopsBot 定制零拷贝大图、目标/关键点、OCR 与语义分割 IDL 库。'
    },
    'librmw_fastrtps_cpp.so': {
      badge: 'FastDDS + DMABUF SHM',
      kind: 'bridge',
      loc: 'FASTDDS_DMABUF_BACKEND=1',
      desc: '支撑 /tbmem_img 物理零拷贝与 QoS 匹配。'
    },
    'libwebsockets.so': {
      badge: 'WebViz WS :9090',
      kind: 'so',
      loc: 'topsbot_webviz/CMakeLists.txt',
      desc: 'WebViz Canvas 浏览器推流端口，qa_webviz_probe.py 直连收包统计真 30fps。'
    },
    'libprotobuf.so': {
      badge: 'topsbot_web.proto',
      kind: 'bridge',
      loc: 'topsbot_webviz/proto/topsbot_web.proto',
      desc: '承载 WebFrameMessage (image + overlay + stats) 序列化格式。'
    }
  };
  window.TAB7_CALLER_RESOLVER = function(fileObj, chain, activeFk) {
    const srcRec = (activeFk && window.TAB7_FUNC_SOURCES && window.TAB7_FUNC_SOURCES[activeFk]) || null;
    if (chain && chain.origin) return chain.origin;
    if (srcRec && srcRec.origin) return srcRec.origin;
    return { kind: 'userspace_sdk_chain', hasUserspaceApp: true, hasSoChain: false, summary: 'qa_cases CLI' };
  };
})();
