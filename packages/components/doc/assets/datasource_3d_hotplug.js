/* ============================================================================
 * datasource_3d_hotplug.js
 * 通用 3D 类行为模型引擎 (Generic Behavioral 3D Class Engine — DataSource 实例化)
 *
 * 设计理念（完全忠实于架构设计需求）：
 *   1. 只有一套通用的「数据源 3D 物理机械模型」(DataSource3DMachine)，右侧可配置所有类参数。
 *   2. 接口即热插拔插件 (Interface Plugins)：可动态插入/拔出 IDataSourceNavigator、
 *      IEncodedPacketSource，或导入外部 .hpp / .json 自定义接口，3D 顶排针脚与左侧操作按钮实时同步增减。
 *   3. 动画与 C++ 代码逻辑 1:1 绑定：每次点击接口方法（或点击 3D 热插拔针脚），先运行真实 C++ 前置守卫
 *      与成员变量状态机，再精确驱动对应的 3D 机构动作（打开文件仓门/光学探测/滑轨Seek/出包/提交/回滚/红灯阻断）。
 * ============================================================================ */
(function (global) {
  'use strict';

  const PLUGIN_COLORS = [0x38bdf8, 0x34d399, 0xa78bfa, 0xfbbf24, 0xf472b6];

  /** 内置热插拔接口包（完全对齐 components 真实代码逻辑） */
  const BUILTIN_INTERFACES = [
    {
      id: 'IDataSourceNavigator',
      name: 'IDataSourceNavigator',
      colorHex: '#38bdf8',
      colorInt: 0x38bdf8,
      plugged: true,
      description: '数据源统一导航抽象契约（开关 / 位置 Seek / 帧进度查询）',
      methods: [
        {
          id: 'open',
          name: 'open',
          ret: 'bool',
          params: '',
          qualifier: 'override',
          animAction: 'door_open',
          summary: '打开数据源文件/流并探测视频轨',
          cppSnippet: [
            'if (is_open_.load()) return true;',
            'if (!openInput()) return false; // 分配 AVFormatContext',
            'avformat_find_stream_info(format_ctx_ptr_, nullptr);',
            'findVideoStream(); total_frames_ = estimateTotalFrames();',
            'is_open_.store(true); current_frame_index_ = 0; return true;'
          ].join('\n')
        },
        {
          id: 'open_path',
          name: 'open',
          ret: 'bool',
          params: 'const char* path',
          argSpec: { key: 'path', label: 'path', type: 'text', defaultVal: '/data/sample_1080p.mp4' },
          qualifier: 'override',
          animAction: 'door_open_path',
          summary: '更新 file_path_ 后执行打开',
          cppSnippet: [
            'if (path && path[0]) { file_path_ = path; kind_ = classifyPath(file_path_); }',
            'return open();'
          ].join('\n')
        },
        {
          id: 'close',
          name: 'close',
          ret: 'void',
          params: '',
          qualifier: 'override',
          animAction: 'door_close',
          summary: '关闭句柄、回收上下文并复位帧状态',
          cppSnippet: [
            'bool expected = true;',
            'if (!is_open_.compare_exchange_strong(expected, false)) return;',
            'if (format_ctx_ptr_) avformat_close_input(&format_ctx_ptr_);',
            'video_stream_index_ = -1; total_frames_ = -1; current_frame_index_ = 0;'
          ].join('\n')
        },
        {
          id: 'seek',
          name: 'seek',
          ret: 'bool',
          params: 'int frame_index',
          argSpec: { key: 'frame', label: 'frame', type: 'number', defaultVal: 120 },
          qualifier: 'override',
          animAction: 'rail_seek',
          summary: '移动读取磁头至目标帧位置（RTSP 禁止 seek）',
          cppSnippet: [
            'if (kind_ == Kind::Rtsp) return false; // RTSP stream cannot seek',
            'if (!is_open_.load() || frame_index < 0 || frame_index >= total_frames_) return false;',
            'av_seek_frame(format_ctx_ptr_, video_stream_index_, ts, AVSEEK_FLAG_BACKWARD);',
            'eof_reached_ = false; current_frame_index_ = frame_index; return true;'
          ].join('\n')
        },
        {
          id: 'seekToBegin',
          name: 'seekToBegin',
          ret: 'bool',
          params: '',
          qualifier: 'override',
          animAction: 'rail_seek_begin',
          summary: '等价于 seek(0)',
          cppSnippet: 'return seek(0);'
        },
        {
          id: 'seekToEnd',
          name: 'seekToEnd',
          ret: 'bool',
          params: '',
          qualifier: 'override',
          animAction: 'rail_seek_end',
          summary: '跳转至最后一帧 total_frames_ - 1',
          cppSnippet: 'return total_frames_ > 0 ? seek(total_frames_ - 1) : false;'
        },
        {
          id: 'skip',
          name: 'skip',
          ret: 'bool',
          params: 'int frame_count',
          argSpec: { key: 'delta', label: 'delta', type: 'number', defaultVal: 30 },
          qualifier: 'override',
          animAction: 'rail_skip',
          summary: '基于当前帧偏移 target = max(0, current + delta)',
          cppSnippet: 'int target = std::max(0, current_frame_index_ + frame_count);\nreturn seek(target);'
        }
      ]
    },
    {
      id: 'IEncodedPacketSource',
      name: 'IEncodedPacketSource',
      colorHex: '#34d399',
      colorInt: 0x34d399,
      plugged: true,
      description: '编码数据包三态接口（取包 acquire / 提交 commit / 取消 cancel）',
      methods: [
        {
          id: 'acquireEncodedPacket',
          name: 'acquireEncodedPacket',
          ret: 'PacketAcquireResult',
          params: 'AVPacket* out_packet, void* worker_id',
          qualifier: 'override',
          animAction: 'packet_acquire',
          summary: '解复用读取一个 AVPacket 送入暂存区（触发 loop 或 EOF）',
          cppSnippet: [
            'if (!is_open_.load() || in_flight_packet_) return Result::invalidMode();',
            'if (max_frames_ > 0 && frames_read_ >= max_frames_) { eof_reached_ = true; return Result::eof(); }',
            'int ret = av_read_frame(format_ctx_ptr_, out_packet);',
            'if (ret == AVERROR_EOF && tryRestartForLoop()) ret = av_read_frame(...);',
            'current_frame_index_++; frames_read_++; in_flight_packet_ = true; return Result::success(out_packet);'
          ].join('\n')
        },
        {
          id: 'commitEncodedPacket',
          name: 'commitEncodedPacket',
          ret: 'bool',
          params: 'void* worker_id',
          qualifier: 'override',
          animAction: 'packet_commit',
          summary: '确认消费当前暂存包并经输出口释放归还',
          cppSnippet: [
            'if (!in_flight_packet_) return false; // Not acquired',
            'pool->releaseFilled(current_buffer_);',
            'in_flight_packet_ = false; packets_committed_++; return true;'
          ].join('\n')
        },
        {
          id: 'cancelEncodedPacket',
          name: 'cancelEncodedPacket',
          ret: 'void',
          params: 'void* worker_id',
          qualifier: 'override',
          animAction: 'packet_cancel',
          summary: '取消读取并将未消费包退回缓冲池',
          cppSnippet: [
            'if (!in_flight_packet_) return;',
            'in_flight_packet_ = false; packets_cancelled_++; // rollback staging'
          ].join('\n')
        }
      ]
    }
  ];

  const SAMPLE_CUSTOM_HPP = `// 示例可导入 C++ 接口：热插拔后立即出现在 3D 针脚栏与左侧按钮区
class IStreamMaintenanceControl {
public:
    virtual ~IStreamMaintenanceControl() = default;

    /// @anim(buffer_flush)
    virtual bool flushPacketBuffer() = 0;

    /// @anim(door_open)
    virtual bool reconnectStream() = 0;

    /// @anim(fault_interrupt)
    virtual void triggerInterrupt() = 0;
};`;

  /** 基于关键字或 @anim(...) 注释，自动把导入的 C++ 接口方法绑定到物理 3D 动画与代码状态逻辑 */
  function inferAnimAction(methodName, explicitTag) {
    if (explicitTag) return explicitTag;
    const n = String(methodName || '').toLowerCase();
    if (n.includes('open') || n.includes('connect') || n.includes('start') || n.includes('init')) return 'door_open';
    if (n.includes('close') || n.includes('stop') || n.includes('shutdown') || n.includes('release')) return 'door_close';
    if (n.includes('seek') || n.includes('jump') || n.includes('rewind')) return 'rail_seek';
    if (n.includes('skip') || n.includes('step') || n.includes('next')) return 'rail_skip';
    if (n.includes('acquire') || n.includes('read') || n.includes('pop') || n.includes('fetch')) return 'packet_acquire';
    if (n.includes('commit') || n.includes('push') || n.includes('ack') || n.includes('submit')) return 'packet_commit';
    if (n.includes('cancel') || n.includes('abort') || n.includes('rollback')) return 'packet_cancel';
    if (n.includes('flush') || n.includes('clear') || n.includes('reset')) return 'buffer_flush';
    if (n.includes('interrupt') || n.includes('fault') || n.includes('kill')) return 'fault_interrupt';
    return 'pulse_probe';
  }

  /** 解析 C++ .hpp 文本为可热插拔接口插件对象 */
  function parseCppInterfaceHeader(rawText, colorIdx) {
    const text = String(rawText || '');
    const classMatch = text.match(/(?:class|struct)\s+([A-Za-z_][A-Za-z0-9_]*)/);
    const ifaceName = classMatch ? classMatch[1] : 'ICustomImportedInterface';
    const methods = [];

    const lines = text.split('\n');
    let pendingAnimTag = '';
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();
      const tagMatch = line.match(/@anim\(\s*([a-zA-Z0-9_]+)\s*\)/);
      if (tagMatch) {
        pendingAnimTag = tagMatch[1];
        continue;
      }
      if (!line || line.startsWith('//') || line.startsWith('/*') || line.includes('~')) continue;
      const m = line.match(/^(?:virtual\s+)?([A-Za-z0-9_:<>\*&\s]+?)\s+([A-Za-z_][A-Za-z0-9_]*)\s*\(([^)]*)\)\s*(const)?\s*(override)?\s*(?:=\s*0)?\s*;/);
      if (!m) continue;
      const ret = m[1].trim();
      const name = m[2].trim();
      const params = m[3].trim();
      const qualifier = line.includes('= 0') ? '= 0' : (m[5] ? 'override' : 'method');
      const animAction = inferAnimAction(name, pendingAnimTag);
      pendingAnimTag = '';

      let argSpec = null;
      if (params.includes('int ') || params.includes('frame') || params.includes('index')) {
        argSpec = { key: 'val', label: 'arg', type: 'number', defaultVal: 60 };
      } else if (params.includes('char*') || params.includes('string') || params.includes('path')) {
        argSpec = { key: 'val', label: 'str', type: 'text', defaultVal: '/data/custom_stream.mp4' };
      }

      methods.push({
        id: `${ifaceName}_${name}_${methods.length}`,
        name,
        ret,
        params,
        argSpec,
        qualifier,
        animAction,
        summary: `导入方法 [${animAction}]`,
        cppSnippet: `// Imported from ${ifaceName}\n${ret} ${ifaceName}::${name}(${params}) -> anim:${animAction}`
      });
    }

    const col = PLUGIN_COLORS[(colorIdx || 2) % PLUGIN_COLORS.length];
    return {
      id: ifaceName,
      name: ifaceName,
      colorInt: col,
      colorHex: '#' + col.toString(16).padStart(6, '0'),
      plugged: true,
      imported: true,
      description: `外部导入接口（共解析 ${methods.length} 个方法）`,
      methods
    };
  }

  /** 解析 JSON 接口插件文本 */
  function parseJsonInterfacePlugin(rawText, colorIdx) {
    const obj = JSON.parse(rawText);
    const list = Array.isArray(obj) ? obj : (obj.interfaces ? obj.interfaces : [obj]);
    return list.map((p, idx) => {
      const col = PLUGIN_COLORS[((colorIdx || 2) + idx) % PLUGIN_COLORS.length];
      return {
        id: p.id || p.name || ('ImportedPlugin_' + idx),
        name: p.name || p.id || ('ImportedPlugin_' + idx),
        colorInt: col,
        colorHex: p.colorHex || ('#' + col.toString(16).padStart(6, '0')),
        plugged: true,
        imported: true,
        description: p.description || 'JSON 导入接口包',
        methods: (p.methods || []).map((m, mi) => ({
          id: m.id || `${m.name}_${mi}`,
          name: m.name || 'customOp',
          ret: m.ret || 'bool',
          params: m.params || '',
          argSpec: m.argSpec || null,
          qualifier: m.qualifier || 'override',
          animAction: m.animAction || inferAnimAction(m.name),
          summary: m.summary || m.name,
          cppSnippet: m.cppSnippet || `// Custom JSON behavior: ${m.animAction || m.name}\nreturn true;`
        }))
      };
    });
  }

  /** 制作清晰 CanvasTexture 用于 3D 机箱表面动态状态显示屏 */
  function makeFaceplateCanvas() {
    const canvas = document.createElement('canvas');
    canvas.width = 768;
    canvas.height = 384;
    const tex = new THREE.CanvasTexture(canvas);
    tex.anisotropy = 4;
    return { canvas, ctx: canvas.getContext('2d'), tex };
  }

  function makePinLabelTexture(text, colorHex) {
    const c = document.createElement('canvas');
    c.width = 320;
    c.height = 128;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#030916';
    ctx.fillRect(0, 0, 320, 128);
    ctx.strokeStyle = colorHex;
    ctx.lineWidth = 6;
    ctx.strokeRect(3, 3, 314, 122);
    ctx.fillStyle = '#f8fafc';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    const clean = String(text || '');
    if (clean.length > 13) {
      // Two-line smart split around camelCase or middle for ultra-crisp 3D readability
      let splitAt = Math.ceil(clean.length * 0.52);
      const camelMatch = clean.slice(5, clean.length - 3).search(/[A-Z]/);
      if (camelMatch >= 0) splitAt = camelMatch + 5;
      const line1 = clean.slice(0, splitAt);
      const line2 = clean.slice(splitAt);
      ctx.font = 'bold 34px ui-monospace, Menlo, monospace';
      ctx.fillText(line1, 160, 42, 294);
      ctx.fillStyle = '#bae6fd';
      ctx.fillText(line2, 160, 88, 294);
    } else {
      let sz = 40;
      while (sz > 24) {
        ctx.font = `bold ${sz}px ui-monospace, Menlo, monospace`;
        if (ctx.measureText(clean).width <= 292) break;
        sz -= 2;
      }
      ctx.fillText(clean, 160, 64, 292);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.anisotropy = 4;
    return tex;
  }

  function makeCartridgeLabelTexture(text) {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 128;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#082f49';
    ctx.fillRect(0, 0, 256, 128);
    ctx.strokeStyle = '#67e8f9';
    ctx.lineWidth = 5;
    ctx.strokeRect(2, 2, 252, 124);
    ctx.fillStyle = '#67e8f9';
    ctx.font = 'bold 20px ui-monospace, Menlo, monospace';
    ctx.textAlign = 'center';
    ctx.fillText('SOURCE FILE', 128, 42);
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 18px ui-monospace, Menlo, monospace';
    ctx.fillText(text || 'media.mp4', 128, 86, 228);
    const tex = new THREE.CanvasTexture(c);
    tex.anisotropy = 4;
    return tex;
  }

  /**
   * 创建通用 3D DataSource 类物理引擎实例
   */
  function createDataSource3DMachine(scene, initialState) {
    const root = new THREE.Group();
    scene.add(root);

    const state = Object.assign({
      className: 'EncodedPacketSourceFromFile',
      backingKind: 'Video',      // Video | Image | Rtsp | BufferPool
      filePath: '/data/demo_1080p.mp4',
      totalFrames: 300,
      maxFrames: 0,
      loopCount: 1,
      simulateOpenFail: false,
      isOpen: false,
      eofReached: false,
      currentFrameIndex: 0,
      framesRead: 0,
      loopsCompleted: 0,
      inFlightPacket: false,
      packetsCommitted: 0,
      packetsCancelled: 0,
      videoStreamIndex: -1,
      activeActionName: 'IDLE (待命)',
      lastReturnText: 'none',
      statusKind: 'idle'         // idle | ok | err | warn
    }, initialState || {});

    const anim = {
      doorAngle: 0,              // 0 = 闭合, ~1.85 rad = 打开
      doorTarget: 0,
      cartridgeX: -6.95,         // -6.95 = 退仓分离, -4.95 = 插入对接就位
      cartridgeTargetX: -6.95,
      headNorm: 0,               // 0..1 滑轨位置
      probeAlpha: 0,
      drumAngle: 0,
      drumSpinBoost: 0,
      packetProgress: 0,         // 0=drum, 1=staging, 2=out-commit, -1=recycle
      packetMode: 'hidden',      // hidden | to_staging | in_staging | committing | cancelling
      faultFlash: 0,
      flushWave: 0,
      pulseWave: 0
    };

    // 1. 主机底座 Chassis Base (x 范围: [-3.9, +5.5]，为左侧源文件仓留出独立可视对接区)
    const chassisGeo = new THREE.BoxGeometry(9.4, 4.4, 3.4);
    const faceplate = makeFaceplateCanvas();
    const chassisSideMat = new THREE.MeshStandardMaterial({ color: 0x0b1628, roughness: 0.42, metalness: 0.25 });
    const chassisTopMat = new THREE.MeshStandardMaterial({ color: 0x10203a, roughness: 0.35, metalness: 0.3 });
    const screenMat = new THREE.MeshBasicMaterial({ map: faceplate.tex });
    const chassisMesh = new THREE.Mesh(chassisGeo, [
      chassisSideMat, chassisSideMat, chassisTopMat, chassisSideMat, screenMat, chassisSideMat
    ]);
    chassisMesh.position.set(0.8, 0, 0);
    chassisMesh.add(new THREE.LineSegments(
      new THREE.EdgesGeometry(chassisGeo),
      new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.85 })
    ));
    root.add(chassisMesh);

    // 2. 左侧介质对接舱（源文件盒 + 物理铰链仓门 + FFmpeg 光学探针，独立位于机箱左侧，动作全程可视）
    const sourceBayGroup = new THREE.Group();
    sourceBayGroup.position.set(0, 0, 0);
    root.add(sourceBayGroup);

    // 底座接驳导轨托盘
    const dockTray = new THREE.Mesh(
      new THREE.BoxGeometry(4.4, 0.22, 2.4),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.5 })
    );
    dockTray.position.set(-6.1, -1.55, 0);
    dockTray.add(new THREE.LineSegments(
      new THREE.EdgesGeometry(dockTray.geometry),
      new THREE.LineBasicMaterial({ color: 0x1e3a5f })
    ));
    sourceBayGroup.add(dockTray);

    // 源介质盒（可滑入滑出，带明显标签）
    const cartGeo = new THREE.BoxGeometry(2.2, 2.0, 2.0);
    const cartMat = new THREE.MeshStandardMaterial({ color: 0x0e7490, emissive: 0x083344, emissiveIntensity: 0.55, roughness: 0.3 });
    const cartFaceMat = new THREE.MeshBasicMaterial({ map: makeCartridgeLabelTexture(state.filePath.split('/').pop()) });
    const cartridgeMesh = new THREE.Mesh(cartGeo, [cartMat, cartMat, cartMat, cartMat, cartFaceMat, cartMat]);
    cartridgeMesh.position.set(anim.cartridgeX, -0.38, 0);
    cartridgeMesh.add(new THREE.LineSegments(
      new THREE.EdgesGeometry(cartGeo),
      new THREE.LineBasicMaterial({ color: 0x67e8f9 })
    ));
    sourceBayGroup.add(cartridgeMesh);

    // 仓口边框与铰链门（open() 动画核心可见机构）
    const bayFrame = new THREE.Mesh(
      new THREE.BoxGeometry(0.28, 2.6, 2.3),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5 })
    );
    bayFrame.position.set(-4.02, -0.35, 0);
    sourceBayGroup.add(bayFrame);

    const doorPivot = new THREE.Group();
    doorPivot.position.set(-4.22, 0.92, 0); // 顶部铰链轴
    const doorGeo = new THREE.BoxGeometry(0.18, 2.4, 2.1);
    const doorMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, emissive: 0x0369a1, emissiveIntensity: 0.45, roughness: 0.25 });
    const doorMesh = new THREE.Mesh(doorGeo, doorMat);
    doorMesh.position.set(0, -1.2, 0);
    doorMesh.add(new THREE.LineSegments(
      new THREE.EdgesGeometry(doorGeo),
      new THREE.LineBasicMaterial({ color: 0x7dd3fc })
    ));
    doorPivot.add(doorMesh);
    sourceBayGroup.add(doorPivot);

    // 内部光学探针激光锥 (avformat_find_stream_info 探测光束，清晰照亮对接舱前缘)
    const probeMat = new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.0, wireframe: false });
    const probeCone = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.72, 2.3, 14, 1, true), probeMat);
    probeCone.rotation.z = Math.PI / 2;
    probeCone.position.set(-4.65, -0.35, 1.18);
    sourceBayGroup.add(probeCone);

    // 3. 前下方 Seek 帧导航滑轨与激光读头（位于机箱下沿，绝对不遮挡顶部热插拔针脚）
    const railGroup = new THREE.Group();
    railGroup.position.set(0.8, -2.55, 1.88);
    root.add(railGroup);

    const railBar = new THREE.Mesh(
      new THREE.BoxGeometry(9.2, 0.16, 0.22),
      new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.35 })
    );
    railGroup.add(railBar);

    const progressFillMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
    const progressFill = new THREE.Mesh(new THREE.BoxGeometry(1, 0.18, 0.26), progressFillMat);
    railGroup.add(progressFill);

    const headGeo = new THREE.BoxGeometry(0.46, 0.54, 0.42);
    const headMat = new THREE.MeshStandardMaterial({ color: 0xfde047, emissive: 0xca8a04, emissiveIntensity: 0.65 });
    const readHead = new THREE.Mesh(headGeo, headMat);
    readHead.position.set(-4.4, 0.08, 0);
    railGroup.add(readHead);

    // 4. 右侧：解复用滚轮 Drum + AVPacket 暂存台 + Commit 输出口
    const drumGroup = new THREE.Group();
    drumGroup.position.set(4.5, 0.0, 2.15);
    root.add(drumGroup);

    const drumGeo = new THREE.CylinderGeometry(0.82, 0.82, 0.45, 14);
    const drumMat = new THREE.MeshStandardMaterial({ color: 0x065f46, emissive: 0x047857, emissiveIntensity: 0.35, wireframe: false });
    const drumMesh = new THREE.Mesh(drumGeo, drumMat);
    drumMesh.rotation.x = Math.PI / 2;
    drumMesh.add(new THREE.LineSegments(
      new THREE.EdgesGeometry(drumGeo),
      new THREE.LineBasicMaterial({ color: 0x34d399 })
    ));
    drumGroup.add(drumMesh);

    // 物理 AVPacket 立方块（在 Staging 台与 Output Port 间按代码状态移动）
    const pktGeo = new THREE.BoxGeometry(0.95, 0.68, 0.68);
    const pktMat = new THREE.MeshStandardMaterial({ color: 0x10b981, emissive: 0x059669, emissiveIntensity: 0.65 });
    const pktMesh = new THREE.Mesh(pktGeo, pktMat);
    pktMesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(pktGeo), new THREE.LineBasicMaterial({ color: 0xa7f3d0 })));
    pktMesh.visible = false;
    root.add(pktMesh);

    // 输出口闸门（commit 时变亮绿）
    const outGateGeo = new THREE.TorusGeometry(0.76, 0.11, 10, 24);
    const outGateMat = new THREE.MeshBasicMaterial({ color: 0x334155 });
    const outGate = new THREE.Mesh(outGateGeo, outGateMat);
    outGate.rotation.y = Math.PI / 2;
    outGate.position.set(6.25, -0.35, 0);
    root.add(outGate);

    // 5. 顶部双排阶梯热插拔接口排插 (2-Tier Staggered Hot-Plug Interface Socket Rail)
    const pinRack = new THREE.Group();
    pinRack.position.set(0.8, 2.32, 0.15);
    root.add(pinRack);

    let pinMeshes = [];

    function rebuildInterfacePins(interfaces) {
      while (pinRack.children.length > 0) pinRack.remove(pinRack.children[0]);
      pinMeshes = [];
      const activeMethods = [];
      (interfaces || []).forEach(iface => {
        if (!iface.plugged) return;
        (iface.methods || []).forEach(m => {
          activeMethods.push({ iface, method: m });
        });
      });

      const perRow = Math.max(5, Math.ceil(activeMethods.length / 2));
      activeMethods.forEach((entry, idx) => {
        const row = Math.floor(idx / perRow);
        const colIdx = idx % perRow;
        const rowCount = row === 0 ? Math.min(perRow, activeMethods.length) : (activeMethods.length - perRow);
        const spacing = Math.min(1.52, 8.8 / Math.max(1, rowCount));
        const px = -((rowCount - 1) * spacing) * 0.5 + colIdx * spacing;
        const py = row === 0 ? 0.52 : 1.56;
        const pz = row === 0 ? 0.78 : -0.58;

        const pinW = Math.min(1.42, spacing * 0.9);
        const pinGeo = new THREE.BoxGeometry(pinW, 0.84, 0.54);
        const pColor = entry.iface.colorInt || 0x38bdf8;
        const pMat = new THREE.MeshStandardMaterial({
          color: 0x091426,
          emissive: pColor,
          emissiveIntensity: 0.28,
          roughness: 0.3
        });
        const pin = new THREE.Mesh(pinGeo, pMat);
        pin.position.set(px, py, pz);
        pin.add(new THREE.LineSegments(new THREE.EdgesGeometry(pinGeo), new THREE.LineBasicMaterial({ color: pColor })));

        const sigText = entry.method.params ? `${entry.method.name}(..)` : `${entry.method.name}()`;
        const lblMat = new THREE.MeshBasicMaterial({ map: makePinLabelTexture(sigText, entry.iface.colorHex || '#38bdf8') });
        const lblPlane = new THREE.Mesh(new THREE.PlaneGeometry(pinW * 0.96, 0.68), lblMat);
        lblPlane.position.set(0, 0, 0.29);
        pin.add(lblPlane);

        pin.userData = {
          kind: 'hotplugPin',
          ifaceId: entry.iface.id,
          methodId: entry.method.id,
          methodObj: entry.method,
          ifaceObj: entry.iface,
          baseY: py,
          mat: pMat
        };
        pinRack.add(pin);
        pinMeshes.push(pin);
      });
    }

    function redrawFaceplate() {
      const ctx = faceplate.ctx;
      const W = faceplate.canvas.width, H = faceplate.canvas.height;
      ctx.fillStyle = '#06101f';
      ctx.fillRect(0, 0, W, H);

      const topBarColor = state.statusKind === 'err' ? '#ef4444' : (state.isOpen ? '#10b981' : '#38bdf8');
      ctx.fillStyle = topBarColor;
      ctx.fillRect(0, 0, W, 14);
      ctx.strokeStyle = topBarColor;
      ctx.lineWidth = 4;
      ctx.strokeRect(2, 2, W - 4, H - 4);

      // Header
      ctx.fillStyle = topBarColor;
      ctx.font = 'bold 21px ui-monospace, Menlo, monospace';
      ctx.fillText(`<<DataSource Instance>>  [${state.backingKind}]`, 24, 46);

      ctx.fillStyle = '#f8fafc';
      let fsz = 34;
      while (fsz > 20) {
        ctx.font = `bold ${fsz}px ui-monospace, Menlo, monospace`;
        if (ctx.measureText(state.className).width <= W - 48) break;
        fsz -= 2;
      }
      ctx.fillText(state.className, 24, 88);

      // Divider
      ctx.strokeStyle = '#1e3a5f';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(24, 108);
      ctx.lineTo(W - 24, 108);
      ctx.stroke();

      // Member registers grid
      const rows = [
        [`file_path_`, state.filePath, '#7dd3fc'],
        [`is_open_`, String(state.isOpen), state.isOpen ? '#34d399' : '#f87171'],
        [`current_frame_index_`, `${state.currentFrameIndex} / ${state.totalFrames}`, '#fde047'],
        [`frames_read_ / loops_`, `${state.framesRead} (loop ${state.loopsCompleted}/${state.loopCount})`, '#cbd5e1'],
        [`in_flight_packet_`, state.inFlightPacket ? 'HELD (待 commit/cancel)' : 'NONE', state.inFlightPacket ? '#fbbf24' : '#64748b'],
        [`active_op -> ret`, `${state.activeActionName} => ${state.lastReturnText}`, state.statusKind === 'err' ? '#fca5a5' : '#6ee7b7']
      ];

      rows.forEach((r, i) => {
        const y = 148 + i * 38;
        ctx.fillStyle = '#94a3b8';
        ctx.font = 'bold 20px ui-monospace, Menlo, monospace';
        ctx.fillText(r[0] + ':', 26, y);
        ctx.fillStyle = r[2];
        ctx.font = '20px ui-monospace, Menlo, monospace';
        ctx.fillText(r[1], 300, y, W - 324);
      });

      faceplate.tex.needsUpdate = true;
    }

    function applyVisualTargetsFromState() {
      anim.doorTarget = state.isOpen ? 1.85 : 0;
      anim.cartridgeTargetX = state.isOpen ? -5.18 : -7.05;
      cartFaceMat.map = makeCartridgeLabelTexture(state.filePath.split('/').pop() || state.backingKind);
      cartFaceMat.needsUpdate = true;
      if (state.totalFrames > 0) {
        anim.headNorm = Math.max(0, Math.min(1, state.currentFrameIndex / Math.max(1, state.totalFrames - 1)));
      } else {
        anim.headNorm = 0;
      }
      cartMat.color.setHex(
        state.backingKind === 'Rtsp' ? 0x6d28d9 : (state.backingKind === 'BufferPool' ? 0x059669 : 0x0e7490)
      );
      if (state.inFlightPacket && anim.packetMode !== 'to_staging') {
        anim.packetMode = 'in_staging';
      } else if (!state.inFlightPacket && anim.packetMode === 'in_staging') {
        anim.packetMode = 'hidden';
      }
      redrawFaceplate();
    }

    /** 根据接口定义 + C++ 逻辑执行动作并触发 3D 物理动画 */
    function executeMethod(methodObj, argValue, onPinHighlight) {
      const action = methodObj.animAction || inferAnimAction(methodObj.name);
      const before = {
        isOpen: state.isOpen,
        frame: state.currentFrameIndex,
        read: state.framesRead,
        inFlight: state.inFlightPacket,
        eof: state.eofReached
      };

      let retVal = '';
      let ok = true;
      let detail = '';

      if (action === 'door_open' || action === 'door_open_path') {
        if (action === 'door_open_path' && argValue) {
          state.filePath = String(argValue);
          if (state.filePath.startsWith('rtsp://')) state.backingKind = 'Rtsp';
        }
        if (state.isOpen && action !== 'door_open_path') {
          retVal = 'true (already open)';
          detail = '幂等检查 is_open_.load() == true，保持仓门开启';
          anim.pulseWave = 1.0;
        } else if (state.simulateOpenFail || !state.filePath.trim()) {
          state.isOpen = false;
          state.videoStreamIndex = -1;
          ok = false;
          retVal = 'false (avformat_open_input < 0)';
          detail = 'openInput() 失败：仓门受阻卡死，释放 AVFormatContext 置空';
          anim.faultFlash = 1.0;
        } else {
          state.isOpen = true;
          state.eofReached = false;
          state.videoStreamIndex = 0;
          state.currentFrameIndex = 0;
          state.framesRead = 0;
          state.loopsCompleted = 0;
          state.inFlightPacket = false;
          retVal = 'true';
          detail = '介质盒滑入读取仓 -> 仓门开启 105° -> 光学探针锁定 video_stream[0]';
          anim.probeAlpha = 1.0;
          anim.drumSpinBoost = 1.2;
        }
      } else if (action === 'door_close') {
        if (!state.isOpen) {
          retVal = 'void (already closed)';
          detail = 'CAS compare_exchange_strong 失败（已关闭），直接返回';
          anim.pulseWave = 0.6;
        } else {
          state.isOpen = false;
          state.videoStreamIndex = -1;
          state.currentFrameIndex = 0;
          state.eofReached = false;
          state.inFlightPacket = false;
          retVal = 'void (closed)';
          detail = 'avformat_close_input() 释放句柄 -> 读头复位 -> 仓门闭合上锁';
          anim.packetMode = 'hidden';
        }
      } else if (action === 'rail_seek' || action === 'rail_seek_begin' || action === 'rail_seek_end' || action === 'rail_skip') {
        let target = 0;
        if (action === 'rail_seek_begin') target = 0;
        else if (action === 'rail_seek_end') target = Math.max(0, state.totalFrames - 1);
        else if (action === 'rail_skip') target = Math.max(0, state.currentFrameIndex + (parseInt(argValue, 10) || 0));
        else target = parseInt(argValue, 10) || 0;

        if (state.backingKind === 'Rtsp') {
          ok = false;
          retVal = 'false (RTSP non-seekable)';
          detail = 'kind_ == Kind::Rtsp -> 网络实时流拦截 seek 移动';
          anim.faultFlash = 1.0;
        } else if (!state.isOpen) {
          ok = false;
          retVal = 'false (!is_open_)';
          detail = '数据源未打开，磁头锁定无法移动';
          anim.faultFlash = 1.0;
        } else if (target < 0 || target >= state.totalFrames) {
          ok = false;
          retVal = `false (out of range: ${target})`;
          detail = `目标帧 ${target} 越界 [0, ${state.totalFrames - 1}]`;
          anim.faultFlash = 1.0;
        } else {
          state.currentFrameIndex = target;
          state.eofReached = false;
          retVal = `true (frame=${target})`;
          detail = `av_seek_frame() 命中关键帧 -> 滑轨磁头平滑定位至第 ${target} 帧`;
          anim.pulseWave = 0.8;
        }
      } else if (action === 'packet_acquire') {
        if (!state.isOpen) {
          ok = false;
          retVal = 'Result::invalidMode()';
          detail = '未打开数据源，无法调用 av_read_frame';
          anim.faultFlash = 1.0;
        } else if (state.inFlightPacket) {
          ok = false;
          retVal = 'Result::invalidMode(uncommitted)';
          detail = '上一帧 AVPacket 尚未 commit/cancel，阻塞防覆盖';
          anim.faultFlash = 1.0;
        } else {
          const hitMax = state.maxFrames > 0 && state.framesRead >= state.maxFrames;
          const hitEnd = state.currentFrameIndex >= state.totalFrames;
          if (!hitMax && (hitEnd && state.backingKind === 'Video' && state.loopsCompleted + 1 < state.loopCount)) {
            state.loopsCompleted += 1;
            state.currentFrameIndex = 0;
            state.eofReached = false;
          }
          if (hitMax || state.currentFrameIndex >= state.totalFrames) {
            state.eofReached = true;
            ok = false;
            retVal = 'Result::eof()';
            detail = hitMax ? `达到 max_frames_=${state.maxFrames} 上限` : '抵达流尾 AVERROR_EOF';
            anim.faultFlash = 0.7;
          } else {
            state.currentFrameIndex += 1;
            state.framesRead += 1;
            state.inFlightPacket = true;
            anim.drumSpinBoost = 1.8;
            anim.packetMode = 'to_staging';
            anim.packetProgress = 0;
            retVal = `Result::success(pkt#${state.framesRead})`;
            detail = `解复用滚轮旋转取出第 ${state.currentFrameIndex} 帧 AVPacket 送入暂存台`;
          }
        }
      } else if (action === 'packet_commit') {
        if (!state.inFlightPacket) {
          ok = false;
          retVal = 'false (Not acquired)';
          detail = '当前无在途 AVPacket，无法 commit';
          anim.faultFlash = 0.85;
        } else {
          state.inFlightPacket = false;
          state.packetsCommitted += 1;
          anim.packetMode = 'committing';
          anim.packetProgress = 0;
          retVal = `true (committed=${state.packetsCommitted})`;
          detail = 'pool->releaseFilled() 完成消费，数据包穿过绿色输出闸门释放';
        }
      } else if (action === 'packet_cancel') {
        if (!state.inFlightPacket) {
          ok = false;
          retVal = 'void (no-op)';
          detail = '无在途 AVPacket，跳过取消';
          anim.pulseWave = 0.5;
        } else {
          state.inFlightPacket = false;
          state.packetsCancelled += 1;
          anim.packetMode = 'cancelling';
          anim.packetProgress = 0;
          retVal = `void (cancelled=${state.packetsCancelled})`;
          detail = '撤销读取：暂存包退回琥珀色回收缓冲盘';
        }
      } else if (action === 'buffer_flush') {
        state.inFlightPacket = false;
        state.eofReached = false;
        anim.flushWave = 1.0;
        anim.packetMode = 'hidden';
        anim.drumSpinBoost = -2.2;
        retVal = 'true (flushed)';
        detail = '自定义导入接口动作：逆向清空 Packet 暂存区并重置 EOF';
      } else if (action === 'fault_interrupt') {
        state.isOpen = false;
        state.inFlightPacket = false;
        ok = false;
        anim.faultFlash = 1.2;
        retVal = 'void (AVERROR_EXIT)';
        detail = '自定义导入接口动作：触发 interruptCallback 中断并关闭流';
      } else {
        anim.pulseWave = 1.0;
        retVal = methodObj.ret === 'void' ? 'void (ok)' : 'true (ok)';
        detail = `执行导入接口脉冲诊断 [${methodObj.name}]`;
      }

      state.activeActionName = `${methodObj.name}(${argValue !== undefined && argValue !== '' ? argValue : ''})`;
      state.lastReturnText = retVal;
      state.statusKind = ok ? 'ok' : 'err';
      applyVisualTargetsFromState();

      if (typeof onPinHighlight === 'function') onPinHighlight(methodObj.id, ok);

      return {
        ok,
        methodName: state.activeActionName,
        retVal,
        detail,
        cppSnippet: methodObj.cppSnippet,
        before,
        after: {
          isOpen: state.isOpen,
          frame: state.currentFrameIndex,
          read: state.framesRead,
          inFlight: state.inFlightPacket,
          eof: state.eofReached
        }
      };
    }

    function update(dt) {
      const clampedDt = Math.min(0.05, dt || 0.016);
      const lerpFactor = 1 - Math.exp(-8.5 * clampedDt);

      // 1. 仓门平滑旋转（0 -> 1.85 rad 向上掀开）与介质盒推入推出
      anim.doorAngle += (anim.doorTarget - anim.doorAngle) * lerpFactor;
      doorPivot.rotation.z = -anim.doorAngle;

      anim.cartridgeX += (anim.cartridgeTargetX - anim.cartridgeX) * lerpFactor;
      cartridgeMesh.position.x = anim.cartridgeX;

      // 2. 激光读取磁头平滑滑动
      const targetHeadX = -4.4 + anim.headNorm * 8.8;
      readHead.position.x += (targetHeadX - readHead.position.x) * lerpFactor;
      const barWidth = Math.max(0.15, (readHead.position.x + 4.4));
      progressFill.scale.x = barWidth;
      progressFill.position.x = -4.4 + barWidth * 0.5;

      // 3. 光学探针消隐
      if (anim.probeAlpha > 0) {
        anim.probeAlpha = Math.max(0, anim.probeAlpha - clampedDt * 0.7);
      }
      probeMat.opacity = state.isOpen ? Math.max(0.18, anim.probeAlpha * 0.75) : 0;

      // 4. 解复用滚轮旋转
      const baseSpin = state.isOpen ? 1.1 : 0.0;
      if (Math.abs(anim.drumSpinBoost) > 0.02) {
        anim.drumSpinBoost *= Math.exp(-3.2 * clampedDt);
      } else {
        anim.drumSpinBoost = 0;
      }
      anim.drumAngle += (baseSpin + anim.drumSpinBoost) * clampedDt;
      drumMesh.rotation.y = anim.drumAngle;

      // 5. AVPacket 三态动画轨（acquire -> in_staging -> commit / cancel）
      if (anim.packetMode === 'to_staging') {
        anim.packetProgress = Math.min(1, anim.packetProgress + clampedDt * 2.4);
        pktMesh.visible = true;
        pktMat.color.setHex(0x10b981);
        pktMesh.position.set(4.5, -0.35 + Math.sin(anim.packetProgress * Math.PI) * 0.8, 2.15 + (1 - anim.packetProgress) * 0.3);
        if (anim.packetProgress >= 1) anim.packetMode = 'in_staging';
      } else if (anim.packetMode === 'in_staging') {
        pktMesh.visible = true;
        pktMat.color.setHex(0xfbbf24);
        pktMesh.position.set(4.5, -0.35, 2.25);
      } else if (anim.packetMode === 'committing') {
        anim.packetProgress = Math.min(1, anim.packetProgress + clampedDt * 2.6);
        pktMesh.visible = true;
        pktMat.color.setHex(0x34d399);
        pktMesh.position.set(4.5 + anim.packetProgress * 2.6, -0.35, 2.25 * (1 - anim.packetProgress));
        outGateMat.color.setHex(0x34d399);
        if (anim.packetProgress >= 1) {
          anim.packetMode = 'hidden';
          pktMesh.visible = false;
        }
      } else if (anim.packetMode === 'cancelling') {
        anim.packetProgress = Math.min(1, anim.packetProgress + clampedDt * 2.6);
        pktMesh.visible = true;
        pktMat.color.setHex(0xf59e0b);
        pktMesh.position.set(4.5 - anim.packetProgress * 1.4, -0.35 - anim.packetProgress * 1.2, 2.25);
        if (anim.packetProgress >= 1) {
          anim.packetMode = 'hidden';
          pktMesh.visible = false;
        }
      } else {
        pktMesh.visible = false;
        outGateMat.color.setHex(state.isOpen ? 0x0284c7 : 0x334155);
      }

      // 6. 故障红灯 / 冲洗波脉冲
      if (anim.faultFlash > 0) {
        anim.faultFlash = Math.max(0, anim.faultFlash - clampedDt * 1.6);
        doorMat.emissive.setHex(anim.faultFlash > 0.15 ? 0xdc2626 : 0x0369a1);
        headMat.emissive.setHex(anim.faultFlash > 0.15 ? 0xef4444 : 0xca8a04);
      } else if (anim.flushWave > 0) {
        anim.flushWave = Math.max(0, anim.flushWave - clampedDt * 1.4);
        doorMat.emissive.setHex(0x7c3aed);
      } else if (anim.pulseWave > 0) {
        anim.pulseWave = Math.max(0, anim.pulseWave - clampedDt * 1.6);
        doorMat.emissive.setHex(0x0284c7);
      } else {
        doorMat.emissive.setHex(state.isOpen ? 0x059669 : 0x0369a1);
        headMat.emissive.setHex(0xca8a04);
      }

      // 热插拔针脚温和回落
      pinMeshes.forEach(pm => {
        pm.position.y += (pm.userData.baseY - pm.position.y) * Math.min(1, clampedDt * 8);
      });
    }

    function flashPin(methodId, ok) {
      pinMeshes.forEach(pm => {
        if (pm.userData.methodId === methodId) {
          pm.position.y = pm.userData.baseY - 0.28; // 物理按压下陷反馈！
          pm.userData.mat.emissive.setHex(ok ? 0xfde047 : 0xef4444);
          setTimeout(() => {
            pm.userData.mat.emissive.setHex(pm.userData.ifaceObj.colorInt || 0x38bdf8);
          }, 420);
        }
      });
    }

    applyVisualTargetsFromState();

    return {
      root,
      state,
      getPinMeshes: () => pinMeshes,
      rebuildInterfacePins,
      applyVisualTargetsFromState,
      executeMethod,
      flashPin,
      update
    };
  }

  global.DataSource3DHotplug = {
    BUILTIN_INTERFACES,
    SAMPLE_CUSTOM_HPP,
    parseCppInterfaceHeader,
    parseJsonInterfacePlugin,
    createDataSource3DMachine
  };
})(typeof window !== 'undefined' ? window : globalThis);
