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
    'repo.jailbreak': 'GitHub 仓库',
    'repo.add.sileo': '添加到 Sileo',
    'repo.add.zebra': '添加到 Zebra',
    'lang.switch': 'EN',
    'lang.label': 'English',

    'hero.title': '把 iOS 运行时\n交给 Agent',
    'hero.premise': '手机装引擎，电脑接 MCP，连上即分析。',
    'hero.cta.primary': '立即接入',
    'hero.cta.github': 'GitHub 开源',
    'hero.cta.community': 'DecryptHub 官网',

    'oss.title': '开源项目',
    'oss.subtitle': '面向 AI Agent 的三端逆向工具与实战案例，全部在 GitHub 开源。',
    'oss.org': 'github.com/decrypthub ↗',
    'oss.idh': 'iOS 越狱运行时分析引擎与 idh CLI / MCP 网关',
    'oss.adh': 'Android Zygisk 运行时分析平台与 adh CLI / MCP 网关',
    'oss.wdh': '浏览器取证、全量抓包与断点调试 MCP / CLI',
    'oss.cases': 'Web / Android / iOS 逆向分析案例与可复现代码',

    'install.title': '立即接入',
    'install.cli.short': 'AI Agent MCP 网关 · v2.4.1',
    'install.jb.short': 'iOS 15+ · Rootless / RootHide',
    'install.docs.title': '文档与能力',
    'install.docs.short': '24 个 MCP 工具 · 101 项能力 · 7 套技能',
    'install.news.title': '研究与动态',
    'install.news.short': '版本更新与实战分析笔记',

    'hero.src.title': '越狱版 v{ver}',
    'release.notes': '发布说明',
    'release.version': '当前版本 v{ver} · 完整 deb',

    'story.title': '从注入到脚本，\n全程交给 Agent',
    'story.s1': '注入引擎',
    'story.s2': '实时捕获',
    'story.s3': 'Agent 还原',

    'terminus.title': '前往 DecryptHub 社区',
    'terminus.cta.main': '访问 decrypthub.com',

    'docs.kicker': 'DOCS · 文档',
    'docs.title': '三步接入，让 AI 直接看懂 App',
    'docs.subtitle': '手机装插件负责采集、Hook 和反汇编；电脑装 idh 把这些能力接进 Claude Code、Codex 或 Cursor。',
    'docs.toc.start': '开始前',
    'docs.toc.install': '安装与连接',
    'docs.toc.workflow': '怎么用',
    'docs.toc.mcp': 'MCP 工具',
    'docs.toc.limits': '使用边界',
    'docs.start.h2': '开始前',
    'docs.start.lead': 'IOSDecryptHub 直接运行在目标 App 进程里，不需要配代理或抓包证书，就能看到加解密、网络、文件和调用栈。',
    'docs.start.step1t': '1. 准备越狱 iPhone',
    'docs.start.step1d': '支持 iOS 15+ 的 Rootless（arm64）与 RootHide（arm64e）越狱环境，两种包不要混装。',
    'docs.start.step2t': '2. 勾选目标 App',
    'docs.start.step2d': '打开桌面上的 IOSDecryptHub，开启要分析的 App，然后重启该 App；没勾选的应用不会注入。',
    'docs.start.step3t': '3. 电脑安装并连接',
    'docs.start.step3d': '安装 ios-decrypt-hub（需 Python 3.10+），推荐插 USB 用 idh connect usb 连接，运行 idh doctor 确认就绪。',
    'docs.start.step4t': '4. 接进 AI 客户端',
    'docs.start.step4d': '配置 idh mcp 后即可调用 24 个稳定工具（含 9 项共享 PC 侧 VMP 工具，底层覆盖 101 项设备与进程能力）及 7 套内置分析技能。',
    'docs.start.note': '手机服务默认只监听本机回环；需要走局域网时请在手机 Manager 的「连接」页手动开启，且仅在可信网络使用。',
    'docs.install.h2': '安装与连接',
    'docs.install.lead': '整包通过官方签名 APT 源分发，手机端与电脑端分开安装，按顺序配一次即可长期使用。',
    'docs.install.jb.h3': '添加越狱源并安装',
    'docs.install.jb.p1': '一个包里已包含 Manager、Loader、常驻服务与分析引擎，后续直接在 Sileo / Zebra 升级即可。',
    'docs.install.jb.s1': '添加官方源 https://ios.decrypthub.com/。',
    'docs.install.jb.s2': '安装 com.iosdecrypthub（Rootless 选 arm64，RootHide 选 arm64e）。',
    'docs.install.jb.s3': '打开 IOSDecryptHub，开启目标 App 后重启它。',
    'docs.install.idh.h3': '安装 idh 并连接设备',
    'docs.install.idh.p1': '推荐 USB 直连（免开局域网）；看到 IDH Doctor [READY] 就说明链路已通。',
    'docs.install.idh.p2': '走局域网时，先在手机 Manager「连接」页开启 LAN，再把命令换成 idh connect <手机IP>:8088。',
    'docs.install.idh.quickstart': '5 分钟实战指南 →',
    'docs.install.mcp.h3': '接入 MCP 客户端',
    'docs.install.mcp.p': '适用于 Claude Code、Codex、Cursor 或其他支持 stdio MCP 的客户端：',
    'docs.install.mcp.note': '多台设备同时在线时，先运行 idh devices 查看连接 ID，再在 args 中追加 "--target" 和对应 ID。',
    'docs.workflow.h2': '怎么用',
    'docs.workflow.lead': '接好 MCP 后直接用自然语言提问就行，AI 会自己调工具取证、翻文档和交叉核对。',
    'docs.workflow.s1.h3': '先确认目标在线',
    'docs.workflow.s1.p': '让 AI 先做一次快速侦察，确认目标 App 进程、已装 Hook 和镜像基址。',
    'docs.workflow.s2.h3': '按场景加载分析技能',
    'docs.workflow.s2.p': '内置 7 套逆向技能（签名还原、静态加密库、动态 Hook、砸壳等），AI 会按需读取。',
    'docs.workflow.s3.h3': '抓证据、做动态验证',
    'docs.workflow.s3.p': '结合网络请求、加解密记录、反汇编或指令轨迹定位逻辑；改状态的操作必须显式确认。',
    'docs.workflow.s4.h3': '离线沉淀与复算',
    'docs.workflow.s4.p': '大体积事件和 QBDI 轨迹可直接导出到电脑本地分析，避免塞爆对话上下文。',
    'docs.workflow.prompt.h3': '可以直接复制给 AI 的例子',
    'docs.workflow.prompt.body': '先帮我确认目标 App 在线，然后分析刚才触发的登录请求里的 X-Sign 是怎么算的。\n给我带事件编号和调用栈的证据，并写一段能离线复算的 Python 验证脚本。',
    'docs.mcp.h2': 'MCP 工具',
    'docs.mcp.lead': 'idh mcp 对外暴露 24 个长期稳定的工具（15 个设备/拉取/轨迹/技能工具 + 9 个共享 PC 侧 VMP 工具），避免目标 App 重启导致客户端工具列表失效；底层按需调用手机端 101 项能力（82 项进程内 + 19 项设备级含 Mode-0 Mach 观测）。',
    'docs.mcp.in': 'tools/call',
    'docs.mcp.out': 'result',
    'docs.mcp.req': '{r}',
    'docs.limits.h2': '使用边界',
    'docs.limits.lead': '把工具能做和不能做的事提前说清楚，排查时少走弯路。',
    'docs.limits.l1': '仅用于自有或已获明确授权的设备与应用，请勿将服务端口暴露到公网。',
    'docs.limits.l2': '「没抓到事件」不等于「没有发生」：静态链接的加密库或自研网络栈可能绕开系统 API，需要再换 Hook 或轨迹分析切入。',
    'docs.limits.l3': '脱壳只针对当前进程已加载的 Mach-O；扩展进程（PlugIns/*.appex）需要单独处理。',
    'docs.limits.l4': '目标 App 重启或崩溃后，旧的进程句柄会失效，重新获取一次进程信息并按需重装动态 Hook 即可。',

    'title.home': 'IOSDecryptHub · DecryptHub',
    'title.docs': '文档 · IOSDecryptHub',
    'title.news': '研究与动态 · IOSDecryptHub',

    'news.kicker': 'RESEARCH & RELEASES · 研究与动态',
    'news.title': '研究与更新日志',
    'news.releases': '查看 GitHub 全部更新日志 ↗',
    'article.toc': '目录',
    'news.latest': '最新',
    'news.article': '文章',
    'news.readmore': '阅读全文 →',
    'news.back': '← 返回文章列表',

    'foot.desc': '面向 AI Agent 的 iOS 越狱运行时分析工具，隶属 DecryptHub 生态。',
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
    'repo.jailbreak': 'GitHub Repo',
    'repo.add.sileo': 'Add to Sileo',
    'repo.add.zebra': 'Add to Zebra',
    'lang.switch': '中',
    'lang.label': '中文',

    'hero.title': 'Hand iOS runtime\nto your Agent',
    'hero.premise': 'Device engine + MCP gateway. Connect and analyze.',
    'hero.cta.primary': 'Get started',
    'hero.cta.github': 'GitHub',
    'hero.cta.community': 'DecryptHub',

    'oss.title': 'Open Source',
    'oss.subtitle': 'AI-Agent reverse-engineering tools across iOS, Android, and Web, plus reproducible case studies.',
    'oss.org': 'github.com/decrypthub ↗',
    'oss.idh': 'iOS jailbreak runtime analysis engine & idh CLI / MCP gateway',
    'oss.adh': 'Android Zygisk runtime analysis platform & adh CLI / MCP gateway',
    'oss.wdh': 'Browser forensics, traffic capture & breakpoint debugger MCP / CLI',
    'oss.cases': 'Reproducible Web / Android / iOS reverse-engineering case studies',

    'install.title': 'Connect',
    'install.cli.short': 'AI Agent MCP Gateway · v2.4.1',
    'install.jb.short': 'iOS 15+ · Rootless / RootHide',
    'install.docs.title': 'Docs & Tools',
    'install.docs.short': '24 MCP tools · 101 ops · 7 skills',
    'install.news.title': 'Research & Releases',
    'install.news.short': 'Release notes & field analysis guides',

    'hero.src.title': 'Jailbreak v{ver}',
    'release.notes': 'Release notes',
    'release.version': 'Current v{ver} · Complete deb',

    'story.title': 'From injection to verified script,\ndriven by Agent',
    'story.s1': 'Inject',
    'story.s2': 'Capture',
    'story.s3': 'Reconstruct',

    'terminus.title': 'Explore DecryptHub',
    'terminus.cta.main': 'Visit decrypthub.com',

    'docs.kicker': 'DOCS · Documentation',
    'docs.title': 'Three steps to let AI inspect live iOS apps',
    'docs.subtitle': 'The phone package handles capture, hooks, and disassembly; desktop idh connects everything to Claude Code, Codex, or Cursor.',
    'docs.toc.start': 'Before you start',
    'docs.toc.install': 'Install & connect',
    'docs.toc.workflow': 'How to use',
    'docs.toc.mcp': 'MCP tools',
    'docs.toc.limits': 'Limits',
    'docs.start.h2': 'Before you start',
    'docs.start.lead': 'IOSDecryptHub runs inside the target app process—no proxy or root certificate needed—to inspect crypto, network calls, files, and call stacks.',
    'docs.start.step1t': '1. Prepare a jailbroken iPhone',
    'docs.start.step1d': 'Supports iOS 15+ Rootless (arm64) and RootHide (arm64e). Do not mix the two architectures.',
    'docs.start.step2t': '2. Pick target apps',
    'docs.start.step2d': 'Open IOSDecryptHub on the phone, enable the app you want to inspect, and relaunch it. Unselected apps stay untouched.',
    'docs.start.step3t': '3. Install & connect on desktop',
    'docs.start.step3d': 'Install ios-decrypt-hub (Python 3.10+), connect over USB with idh connect usb, and verify with idh doctor.',
    'docs.start.step4t': '4. Attach your AI client',
    'docs.start.step4d': 'Configure idh mcp to unlock 24 stable tools (including 9 shared PC-side VMP tools, backed by 101 device/process operations) and 7 built-in analysis skills.',
    'docs.start.note': 'The phone service listens on loopback by default. Only enable LAN in Manager on trusted local networks.',
    'docs.install.h2': 'Install & connect',
    'docs.install.lead': 'Install the phone package from the signed APT repo and the desktop gateway via PyPI—once configured, both update cleanly.',
    'docs.install.jb.h3': 'Add APT repo & install',
    'docs.install.jb.p1': 'One deb bundles Manager, Loader, background daemon, and the analysis engine; future updates ship straight through Sileo / Zebra.',
    'docs.install.jb.s1': 'Add https://ios.decrypthub.com/ to your package manager.',
    'docs.install.jb.s2': 'Install com.iosdecrypthub (arm64 for Rootless, arm64e for RootHide).',
    'docs.install.jb.s3': 'Open IOSDecryptHub, enable your target app, and relaunch it.',
    'docs.install.idh.h3': 'Install idh & connect',
    'docs.install.idh.p1': 'USB is recommended (no LAN toggle needed). Once idh doctor prints READY, you are set.',
    'docs.install.idh.p2': 'For LAN, enable it on Manager’s Connections tab first, then run idh connect <PHONE_IP>:8088.',
    'docs.install.idh.quickstart': '5-minute Quickstart →',
    'docs.install.mcp.h3': 'Connect your MCP client',
    'docs.install.mcp.p': 'Works with Claude Code, Codex, Cursor, or any stdio MCP client:',
    'docs.install.mcp.note': 'With multiple devices online, run idh devices first and append "--target" plus the connection ID to args.',
    'docs.workflow.h2': 'How to use',
    'docs.workflow.lead': 'Ask in plain language—the agent calls tools, reads built-in playbooks, and cross-checks evidence automatically.',
    'docs.workflow.s1.h3': 'Confirm the target is live',
    'docs.workflow.s1.p': 'Start with a quick read-only triage to inspect online processes, active hooks, and image base addresses.',
    'docs.workflow.s2.h3': 'Load matching playbooks',
    'docs.workflow.s2.p': '7 built-in skills cover request signatures, static crypto, dynamic hooks, async flows, dumping, and more.',
    'docs.workflow.s3.h3': 'Gather & verify evidence',
    'docs.workflow.s3.p': 'Combine network requests, crypto records, disassembly, or traces; any state-changing action requires explicit confirmation.',
    'docs.workflow.s4.h3': 'Analyze heavy dumps offline',
    'docs.workflow.s4.p': 'Pull large event archives and QBDI traces to local disk so long runs never flood your chat context.',
    'docs.workflow.prompt.h3': 'Copy-paste prompt example',
    'docs.workflow.prompt.body': 'Confirm the target app is online, then figure out how X-Sign in the login request I just triggered is computed.\nCite event seqs and call stacks, and write an offline Python script to verify it.',
    'docs.mcp.h2': 'MCP tools',
    'docs.mcp.lead': 'idh mcp exposes 24 stable desktop tools (15 device/pull/trace/skill tools + 9 shared PC-side VMP tools) so client caches never break when apps restart. Underneath, they reach all 101 live capabilities (82 in-process + 19 device-level incl. Mode-0 Mach observers).',
    'docs.mcp.in': 'tools/call',
    'docs.mcp.out': 'result',
    'docs.mcp.req': '{r}',
    'docs.limits.h2': 'Limits',
    'docs.limits.lead': 'Clear expectations save debugging time.',
    'docs.limits.l1': 'Use only on devices and apps you own or are explicitly authorized to test. Never expose service ports to the public internet.',
    'docs.limits.l2': '“No events captured” does not prove nothing ran—statically linked crypto or custom network stacks may bypass system APIs.',
    'docs.limits.l3': 'Dumping covers Mach-O images loaded in the current process; extensions (PlugIns/*.appex) run separately.',
    'docs.limits.l4': 'After an app restarts or crashes, old process handles expire—refresh the live process list and reinstall dynamic hooks as needed.',

    'title.home': 'IOSDecryptHub · DecryptHub',
    'title.docs': 'Docs · IOSDecryptHub',
    'title.news': 'Research & Releases · IOSDecryptHub',

    'news.kicker': 'RESEARCH & RELEASES',
    'news.title': 'Research & Changelogs',
    'news.releases': 'View all changelogs on GitHub ↗',
    'article.toc': 'Contents',
    'news.latest': 'Latest',
    'news.article': 'Article',
    'news.readmore': 'Read more →',
    'news.back': '← Back to list',

    'foot.desc': 'AI-Agent-first iOS jailbreak runtime analysis tool, part of DecryptHub.',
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
