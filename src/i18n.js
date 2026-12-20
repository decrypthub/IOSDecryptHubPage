// Minimal i18n: dictionary + language switch, persisted in localStorage.
// Default: zh. Static text uses [data-i18n="key"]; JS-rendered text uses t(key).

const LS_KEY = 'idh-lang';

export const DICT = {
  zh: {
    'nav.home': '首页',
    'nav.docs': '文档',
    'nav.news': '研究',
    'nav.community': 'DecryptHub 官网',
    'nav.mainSiteHint': '前往 DecryptHub 社区官网',
    'theme.toDark': '切换到深色模式',
    'theme.toLight': '切换到浅色模式',
    'repo.trollstore': '巨魔版源码',
    'repo.trollstore.releases': '巨魔版下载',
    'repo.jailbreak': '越狱版源码',
    'repo.jailbreak.releases': '越狱版下载',
    'repo.add.sileo': '一键添加到 Sileo',
    'repo.add.zebra': '添加到 Zebra',
    'lang.switch': 'EN',
    'lang.label': 'English',

    'hero.badge.ver': 'v{ver}',
    'hero.title': '把 iOS 运行时，\n交给你的 Agent。',
    'hero.premise': '设备安装运行时引擎，电脑运行 idh 2.0 网关。93 项设备与进程级能力经标准 MCP 直接接入 Claude Code、Codex 或任意 Agent，从抓包、密钥、动态 Hook 到反汇编一次闭环。',
    'hero.cta.primary': '开始接入 Agent',
    'hero.cta.docs': '5 分钟文档',
    'hero.cta.community': 'DecryptHub 官网 ↗',
    'hero.stat.caps': '设备 + 进程能力',
    'hero.stat.skills': '内置逆向 Skill',
    'hero.stat.jb': 'Rootless / RootHide',

    'install.kicker': 'INSTALL · 安装与接入',
    'install.title': '一端装引擎，一端接 Agent',
    'install.quickstart': '5 分钟实战指南 ↗',
    'install.cli.title': 'idh 2.0 电脑端网关',
    'install.cli.desc': '专供桌面 AI Agent 的零依赖标准 MCP 与命令行网关。支持 USB / 显式 LAN 连接、进程代际校验、崩溃感知与 7 套热更新逆向 Skill。',
    'install.cli.more': '配置 Claude Code / Codex',
    'install.jb.desc': '含轻量 Loader、常驻服务 idhjd、完整分析引擎与原生 Paper 管理器。添加官方签名源或直接下载对应架构 deb。',
    'install.skills.title': '7 套内置逆向 Skill + idh doctor',
    'install.skills.desc': '覆盖加解密溯源、静态加密库、动态 Hook/Trace、脱壳与 xref、Keychain 取证、自研网络栈与异步因果链，支持 6 小时热更新与只读体检。',
    'install.skills.mcp': '浏览 MCP 工具参考 →',
    'install.skills.hub': 'DecryptHub 技能开放平台 ↗',
    'install.ts.desc': '免越狱独立维护路线，适合使用 TrollStore 注入器的设备直接加载单文件 dylib。',

    'hero.dl.title': '巨魔独立版 v{ver}',
    'hero.src.title': '越狱版 v{ver}',
    'release.notes': '发布说明',
    'release.version': '当前越狱版 v{ver} · 完整 deb',
    'hero.src.prompt': 'APT 源',

    'home.agent.kicker': 'AGENT · MCP WORKFLOW',
    'home.agent.title': '把全部取证与逆向能力交给 AI Agent',
    'home.agent.lead': '手机端暴露运行时取证与逆向领域能力，电脑端 idh 2.0 收敛为专供 AI Agent 的标准 MCP 与命令行网关——先对齐流量、密钥与调用栈，再动态 Hook、Trace、反汇编并产出可复用脚本。',

    'home.caps.kicker': 'CAPABILITIES · 核心能力',
    'home.caps.title': '一条运行时链路，六个观察面',
    'home.caps.lead': '全部能力按进程与设备边界清晰拆分，面向 Agent 编排，零黑盒猜测。',

    'terminus.title': '让 Agent 从真机取证、查资料到社区沉淀全链路打通',
    'terminus.desc': 'IOSDecryptHub 是 DecryptHub 逆向与安全研究生态的 iOS 运行时基础设施。前往主站浏览研究文章、大模型安全能力评测榜与开放平台 Skill。',
    'terminus.cta.main': '访问 DecryptHub 官网',
    'terminus.cta.skill': '接入 Agent 开放平台 ↗',

    'docs.kicker': 'DOCS · 文档',
    'docs.title': '从注入到证据',
    'docs.subtitle': '面向 2.0 Agent-First 架构的使用与能力参考：安装手机端引擎，用 idh 网关连接设备，并通过 MCP 让 AI 读取与验证运行时事实。',
    'docs.toc.start': '开始前',
    'docs.toc.install': '安装与连接',
    'docs.toc.workflow': '分析流程',
    'docs.toc.mcp': 'MCP 工具',
    'docs.toc.limits': '边界与限制',
    'docs.start.h2': '开始前',
    'docs.start.lead': 'IOSDecryptHub 运行在目标 App 进程内，通过 idh 2.0 网关把运行时取证与逆向能力以标准 MCP 协议暴露给 AI Agent，它不是代理服务器。',
    'docs.start.step1t': '准备设备环境',
    'docs.start.step1d': '推荐 iOS 15.0+ Rootless 或 RootHide 越狱设备（免越狱设备可使用独立维护的 TrollStore 版本）。',
    'docs.start.step2t': '选择目标 App',
    'docs.start.step2d': '在手机端 IOSDecryptHub Manager 中开启目标 App（支持个人应用与按需开启普通系统应用），未选中的进程不启用采集。',
    'docs.start.step3t': '连接 idh 2.0 网关',
    'docs.start.step3d': '电脑安装 ios-decrypt-hub，优先通过 USB（或在 Manager 显式开启局域网）连接设备并运行 idh doctor 体检。',
    'docs.start.step4t': '接入 AI Agent',
    'docs.start.step4d': '在 Claude Code、Codex 或 Cursor 中配置 idh mcp，即可调用 93 项设备/进程能力与 7 套内置逆向 Skill。',
    'docs.start.note': '设备端进程服务默认只监听回环；局域网访问需在 Manager 中显式开启，所有变更类操作均经过 CLI 本地确认门禁。',
    'docs.install.h2': '安装与连接',
    'docs.install.lead': '越狱 2.0 是面向 AI Agent 的主力架构；巨魔版继续独立维护源码和发布。请选择与设备环境匹配的路线。',
    'docs.install.tf.h3': 'TrollStore 注入器',
    'docs.install.tf.p1': '适用于已安装 TrollStore 和兼容注入器的免越狱设备：',
    'docs.install.tf.s1': '从首页或 GitHub Releases 下载当前版本 dylib（v1.27.6）。',
    'docs.install.tf.s2': '在注入器中选择目标 App，添加 dylib 并执行注入。',
    'docs.install.tf.s3': '完全退出并重新启动目标 App。',
    'docs.install.tf.s4': '确认设备地址后，再按需通过 idh 或客户端接入。',
    'docs.install.jb.h3': '越狱插件源',
    'docs.install.jb.p1': '适用于 iOS 15.0+ rootless / roothide 环境。两种包对应不同的设备架构，不能混装：',
    'docs.install.jb.s1': '在 Sileo、Zebra 等包管理器中添加官方签名源。',
    'docs.install.jb.s2': '安装 com.iosdecrypthub，选择与设备环境匹配的包。',
    'docs.install.jb.s3': '在桌面打开 IOSDecryptHub，选择要注入的目标 App。（若你在 v1.25.5 之前装过，请手动安装一次新版 deb 或导入 https://ios.decrypthub.com/key.gpg 后刷新源。）',
    'docs.install.jb.s4': '重启目标 App，使用电脑端 idh（USB 或显式开启的 LAN）连接设备服务。',
    'docs.install.idh.h3': 'PC 端 · idh 2.0 网关（AI Agent 专用）',
    'docs.install.idh.p1': '越狱 2.0 推荐 USB 连接（也可在 Manager 显式开启 LAN），5 分钟跑通并直接接入 Claude Code / Codex：',
    'docs.install.idh.p2': 'idh mcp 为 Claude Code、Codex 等 AI Agent 提供标准本机 stdio MCP，并内置 7 套可热更新的逆向与取证 Skill（idh skills / idh_list_skills），把全部运行时取证、加解密审计、Hook、Trace、反汇编与砸壳能力直接交给 AI 客户端。',
    'docs.install.idh.quickstart': '查看 5 分钟 AI Agent 实战指南（含 MCP 配置与 Prompt 示例）→',
    'docs.workflow.h2': '分析流程',
    'docs.workflow.lead': '建议先让 Agent 体检覆盖面与事件流，再做动态 Hook 与二进制定位，最后输出最小可复现证据。',
    'docs.workflow.capture.h3': '覆盖面自检与事件检索',
    'docs.workflow.capture.p': '先用 get_capture_coverage 识别 Cronet/gRPC/静态 TLS 等自研网络栈，再用 query_events 分页检索关键事件。',
    'docs.workflow.trace.h3': '动态 Hook 与调用点定位',
    'docs.workflow.trace.p': '用 hook_method（支持 NSData 全量预览与容器展开）、hook_inline 与 find_string_refs / disassemble_function 确认真实实现。',
    'docs.workflow.correlate.h3': '关联因果链与验证',
    'docs.workflow.correlate.p': '以网络请求为锚点关联时间窗内的加解密与 Keychain 操作，必要时用带 isa 校验的 objc_call 做参数对照验证。',
    'docs.workflow.export.h3': '沉淀最小证据',
    'docs.workflow.export.p': '只导出完成问题所需的事件和诊断信息，敏感字段应在本地脱敏保存，并可将方法论沉淀到 DecryptHub 社区。',
    'docs.mcp.h2': 'MCP 工具',
    'docs.mcp.lead': '电脑端 idh mcp 提供标准本机 stdio MCP，底层通过 idh.device/1 与手机端通信。下列为常用进程级能力示例；完整能力以 idh tools --bundle-id 与 get_capabilities 为准。',
    'docs.mcp.note': '先调用 idh_list_processes / idh_list_capabilities 获取当前进程代际与 93 项真实能力。工具可能受变体、目标镜像和设备环境影响，网页示例不是运行时结果。',
    'docs.mcp.in': 'tools/call',
    'docs.mcp.out': 'result',
    'docs.mcp.req': 'required: {r}',
    'docs.limits.h2': '边界与限制',
    'docs.limits.lead': '运行时观察能力有明确边界。把“没有看到”当成线索，而不是把它当成“绝对不存在”。',
    'docs.limits.l1': 'Hook 只覆盖实际可改写的导入符号、Objective-C 方法或已定位地址的原生函数；静态链接或自研网络栈（Cronet/QUIC/BoringSSL）需结合 get_capture_coverage 切换观察面。',
    'docs.limits.l2': '脱壳只处理当前进程已加载的 App Bundle Mach-O；PlugIns/*.appex 等独立进程需要单独开启。',
    'docs.limits.l3': '内存读取、xref 扫描与事件导出均有有界配额与分页限制；响应中的 coverage / confidence / truncated 字段必须一并判断。',
    'docs.limits.l4': '目标进程崩溃或重启后会失效当前进程代际并明确返回 target_terminated，需要重新启动 App 并重新安装动态 Hook。',

    'news.kicker': 'RESEARCH & RELEASES · 研究与动态',
    'article.toc': '目录',
    'news.latest': '最新',
    'news.article': '文章',
    'news.readmore': '阅读全文 →',
    'news.back': '← 返回文章列表',

    'foot.desc': '面向 AI Agent 的 iOS 运行时取证与逆向分析平台，隶属 DecryptHub 研究生态。',
    'foot.openPlatform': '开放平台',
    'foot.copy': '© 2026 DecryptHub · IOSDecryptHub',
    'foot.built': '属于 <a href="https://decrypthub.com/" target="_blank" rel="noopener noreferrer">DecryptHub</a> 生态 · <a href="https://github.com/decrypthub" target="_blank" rel="noopener noreferrer">GitHub</a>',
    'foot.wechat': '微信搜一搜 DecryptHub',
    'foot.wechat.net': '微信公众号',
    'foot.copied': '已复制',
  },

  en: {
    'nav.home': 'Home',
    'nav.docs': 'Docs',
    'nav.news': 'Research',
    'nav.community': 'DecryptHub',
    'nav.mainSiteHint': 'Visit DecryptHub main site',
    'theme.toDark': 'Switch to dark mode',
    'theme.toLight': 'Switch to light mode',
    'repo.trollstore': 'TrollStore source',
    'repo.trollstore.releases': 'TrollStore releases',
    'repo.jailbreak': 'Jailbreak source',
    'repo.jailbreak.releases': 'Jailbreak releases',
    'repo.add.sileo': 'Add to Sileo',
    'repo.add.zebra': 'Add to Zebra',
    'lang.switch': '中',
    'lang.label': '中文',

    'hero.badge.ver': 'v{ver}',
    'hero.title': 'Hand iOS runtime\nto your Agent.',
    'hero.premise': 'Install the runtime engine on iPhone and run idh 2.0 on desktop. 93 device and process capabilities flow over standard MCP to Claude Code, Codex, or custom agents.',
    'hero.cta.primary': 'Connect your Agent',
    'hero.cta.docs': '5-min Docs',
    'hero.cta.community': 'DecryptHub Site ↗',
    'hero.stat.caps': 'Device + process ops',
    'hero.stat.skills': 'Built-in RE skills',
    'hero.stat.jb': 'Rootless / RootHide',

    'install.kicker': 'INSTALL · SETUP',
    'install.title': 'Engine on iPhone, MCP on desktop',
    'install.quickstart': '5-Min Quickstart ↗',
    'install.cli.title': 'idh 2.0 Desktop Gateway',
    'install.cli.desc': 'Zero-dependency standard stdio MCP and CLI gateway built for AI agents. Supports USB / explicit LAN, generation fencing, crash detection, and 7 hot-updated RE skills.',
    'install.cli.more': 'Configure Claude Code / Codex',
    'install.jb.desc': 'Includes lightweight Loader, idhjd daemon, full runtime engine, and native Paper Manager. Add the signed APT repo or download matching deb directly.',
    'install.skills.title': '7 Built-in RE Skills + idh doctor',
    'install.skills.desc': 'Covers crypto provenance, static crypto, dynamic hooking/tracing, dumping/xrefs, Keychain forensics, custom stacks, and async causal chains with 6h hot updates.',
    'install.skills.mcp': 'Browse MCP tools →',
    'install.skills.hub': 'DecryptHub Open Platform ↗',
    'install.ts.desc': 'Independently maintained non-jailbreak edition for TrollStore injectors via standalone dylib.',

    'hero.dl.title': 'TrollStore Edition v{ver}',
    'hero.src.title': 'Jailbreak v{ver}',
    'release.notes': 'Release notes',
    'release.version': 'Current jailbreak v{ver} · Complete deb',
    'hero.src.prompt': 'APT repo',

    'home.agent.kicker': 'AGENT · MCP WORKFLOW',
    'home.agent.title': 'Hand every forensic & RE capability to AI agents',
    'home.agent.lead': 'The device exposes runtime forensics and reverse-engineering domain capabilities, while idh 2.0 delivers standard MCP and CLI workflows directly to Claude Code, Codex, and desktop agents.',

    'home.caps.kicker': 'CAPABILITIES',
    'home.caps.title': 'One runtime link, six observation surfaces',
    'home.caps.lead': 'Cleanly split across device and process boundaries for deterministic AI agent orchestration.',

    'terminus.title': 'Connect on-device analysis, research lookup, and community sharing',
    'terminus.desc': 'IOSDecryptHub is the iOS runtime infrastructure of the DecryptHub security research ecosystem. Visit the main site for writeups, model benchmarks, and open-platform agent skills.',
    'terminus.cta.main': 'Visit DecryptHub',
    'terminus.cta.skill': 'Open Agent Platform ↗',

    'docs.kicker': 'DOCS · Documentation',
    'docs.title': 'From injection to evidence',
    'docs.subtitle': 'Guide for the 2.0 Agent-First architecture: install the device engine, connect via idh gateway, and let AI inspect live runtime facts over MCP.',
    'docs.toc.start': 'Before you start',
    'docs.toc.install': 'Install & connect',
    'docs.toc.workflow': 'Analysis workflow',
    'docs.toc.mcp': 'MCP tools',
    'docs.toc.limits': 'Limits',
    'docs.start.h2': 'Before you start',
    'docs.start.lead': 'IOSDecryptHub runs inside the target app process and exposes runtime forensics & reverse-engineering capabilities over standard MCP via idh 2.0; it is not a proxy.',
    'docs.start.step1t': 'Prepare your device',
    'docs.start.step1d': 'iOS 15.0+ Rootless or RootHide jailbreak is recommended (non-jailbreak devices can use the independent TrollStore edition).',
    'docs.start.step2t': 'Enable target apps',
    'docs.start.step2d': 'Select target apps in IOSDecryptHub Manager (personal apps or ordinary system apps on demand); unselected processes never load capture.',
    'docs.start.step3t': 'Connect idh 2.0 gateway',
    'docs.start.step3d': 'Install ios-decrypt-hub on desktop, connect over USB (or explicit LAN in Manager), and run idh doctor.',
    'docs.start.step4t': 'Attach your AI Agent',
    'docs.start.step4d': 'Configure idh mcp in Claude Code, Codex, or Cursor to unlock 93 device/process operations and 7 built-in RE skills.',
    'docs.start.note': 'In-process agent HTTP stays loopback-only; LAN access must be enabled explicitly in Manager, and mutating calls require CLI confirmation.',
    'docs.install.h2': 'Install & connect',
    'docs.install.lead': 'Jailbreak 2.0 is the primary AI-Agent architecture; the TrollStore edition maintains its own source and releases.',
    'docs.install.tf.h3': 'TrollStore injector',
    'docs.install.tf.p1': 'For non-jailbroken devices with TrollStore and a compatible injector:',
    'docs.install.tf.s1': 'Download the standalone dylib (v1.27.6) from the homepage or GitHub Releases.',
    'docs.install.tf.s2': 'Select the target app in your injector, attach the dylib, and inject.',
    'docs.install.tf.s3': 'Fully quit and relaunch the target app.',
    'docs.install.tf.s4': 'Confirm the device address and connect via idh or your client.',
    'docs.install.jb.h3': 'Jailbreak package repository',
    'docs.install.jb.p1': 'For iOS 15.0+ rootless / roothide environments. The two packages target different architectures and must not be mixed:',
    'docs.install.jb.s1': 'Add the signed repository in Sileo, Zebra, or another package manager.',
    'docs.install.jb.s2': 'Install com.iosdecrypthub matching your jailbreak environment.',
    'docs.install.jb.s3': 'Open IOSDecryptHub on the Home Screen and enable target apps. (Installed before v1.25.5? Install the new deb once or import https://ios.decrypthub.com/key.gpg before refreshing.)',
    'docs.install.jb.s4': 'Relaunch the target app and connect with idh over USB or explicit LAN.',
    'docs.install.idh.h3': 'PC side · idh 2.0 gateway (AI Agent-first)',
    'docs.install.idh.p1': 'Jailbreak 2.0 prefers USB (or explicit LAN in Manager); verify in 5 minutes and attach Claude Code / Codex:',
    'docs.install.idh.p2': 'idh mcp provides standard local stdio MCP with 7 bundled/hot-updated reverse-engineering & forensic skills (idh skills / idh_list_skills), handing full runtime forensics, crypto audit, hooking, tracing, disassembly, and dumping directly to AI clients.',
    'docs.install.idh.quickstart': 'Read the 5-minute AI Agent Quickstart (MCP config & prompts) →',
    'docs.workflow.h2': 'Analysis workflow',
    'docs.workflow.lead': 'Check coverage and event streams first, hook and disassemble second, and export minimal verified evidence last.',
    'docs.workflow.capture.h3': 'Coverage check & event paging',
    'docs.workflow.capture.p': 'Run get_capture_coverage to spot Cronet/gRPC/static TLS stacks, then page key events with query_events.',
    'docs.workflow.trace.h3': 'Dynamic hooks & call sites',
    'docs.workflow.trace.p': 'Use hook_method (16KB NSData preview & container expansion), hook_inline, find_string_refs, and disassemble_function to confirm real logic.',
    'docs.workflow.correlate.h3': 'Causal chain & verification',
    'docs.workflow.correlate.p': 'Anchor on network requests to correlate nearby crypto/Keychain ops, and verify parameters safely with isa-checked objc_call.',
    'docs.workflow.export.h3': 'Archive minimal evidence',
    'docs.workflow.export.p': 'Export only the records needed, keep secrets redacted locally, and share verified methods back on DecryptHub.',
    'docs.mcp.h2': 'MCP tools',
    'docs.mcp.lead': 'Desktop idh mcp exposes standard local stdio MCP backed by idh.device/1 on the phone. Below are representative process-level examples; run idh tools --bundle-id for live capabilities.',
    'docs.mcp.note': 'Call idh_list_processes and idh_list_capabilities first to discover real process generations and all 93 live operations.',
    'docs.mcp.in': 'tools/call',
    'docs.mcp.out': 'result',
    'docs.mcp.req': 'required: {r}',
    'docs.limits.h2': 'Limits',
    'docs.limits.lead': 'Runtime observation has clear boundaries. Treat absence of events as a clue, never as proof of absence.',
    'docs.limits.l1': 'Hooks cover rebindable imports, ObjC methods, or located native addresses; statically linked stacks (Cronet/QUIC/BoringSSL) require switching observation surfaces via get_capture_coverage.',
    'docs.limits.l2': 'Dumping covers loaded App Bundle Mach-Os in the current process; PlugIns/*.appex extensions run in separate processes.',
    'docs.limits.l3': 'Memory reads, xref scans, and event exports are strictly bounded and paged; always inspect coverage, confidence, and truncated flags.',
    'docs.limits.l4': 'If the target process exits or crashes, its process generation expires and calls return target_terminated until the app is relaunched.',

    'news.kicker': 'RESEARCH & RELEASES',
    'article.toc': 'Contents',
    'news.latest': 'Latest',
    'news.article': 'Article',
    'news.readmore': 'Read more →',
    'news.back': '← Back to list',

    'foot.desc': 'AI-Agent-first iOS runtime forensics & reverse-engineering platform, part of the DecryptHub ecosystem.',
    'foot.openPlatform': 'Open Platform',
    'foot.copy': '© 2026 DecryptHub · IOSDecryptHub',
    'foot.built': 'Part of <a href="https://decrypthub.com/" target="_blank" rel="noopener noreferrer">DecryptHub</a> · <a href="https://github.com/decrypthub" target="_blank" rel="noopener noreferrer">GitHub</a>',
    'foot.wechat': 'Search DecryptHub on WeChat',
    'foot.wechat.net': 'WeChat',
    'foot.copied': 'Copied',
  },
};

function storedLang() {
  try {
    return localStorage.getItem(LS_KEY);
  } catch {
    return null;
  }
}

let lang = storedLang() === 'en' ? 'en' : 'zh';

export function getLang() {
  return lang;
}

export function t(key) {
  const table = DICT[lang] || DICT.zh;
  return table[key] ?? DICT.zh[key] ?? key;
}

export function tpl(key, values) {
  return Object.entries(values).reduce((out, [k, v]) => out.replace(`{${k}}`, String(v)), t(key));
}

export function translateStatic(root = document) {
  root.querySelectorAll('[data-i18n]').forEach((node) => {
    node.textContent = t(node.dataset.i18n);
  });
  root.querySelectorAll('[data-i18n-ph]').forEach((node) => {
    node.placeholder = t(node.dataset.i18nPh);
  });
}

export function setLang(next, { persist = true } = {}) {
  if (next !== 'zh' && next !== 'en') return;
  lang = next;
  if (persist) {
    try {
      localStorage.setItem(LS_KEY, next);
    } catch {
      /* ignore */
    }
  }
  document.documentElement.lang = next === 'en' ? 'en' : 'zh-CN';
  translateStatic();
  document.dispatchEvent(new CustomEvent('idh:langchange', { detail: next }));
}

export function initI18n() {
  document.documentElement.lang = lang === 'en' ? 'en' : 'zh-CN';
  translateStatic();
}
