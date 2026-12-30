// Shared release metadata and stable `idh mcp` tools (verified against IOSDecryptHub v2.2.0 + cli v2.4.0).

export const JAILBREAK_RELEASE = {
  version: '2.2.0',
  url: 'https://github.com/decrypthub/IOSDecryptHub/releases/tag/v2.2.0',
  packages: {
    rootless: {
      filename: 'com.iosdecrypthub_2.2.0_rootless.deb',
      sha256: 'ffa5ef054b580dcc073f0c5e53cc8a2d0e219c1be92c7e72f16cd6b302158738',
    },
    roothide: {
      filename: 'com.iosdecrypthub_2.2.0_roothide.deb',
      sha256: 'd6c523862f1d32a01caf06dc2bbfbcf3471297c2f6d3b9baa0e1f36cd128c5fb',
    },
  },
};

const tool = (name, mode, desc, descEn, args, result) => ({
  name,
  tier: mode,
  req: mode === 'mutation' ? 'allow_mutation: true' : 'read-only',
  desc,
  desc_en: descEn,
  in: JSON.stringify({ name, arguments: args }, null, 2),
  out: JSON.stringify(result, null, 2),
});

export const MCP_TOOLS = [
  tool(
    'idh_quick_triage',
    'read',
    '推荐起点：一次只读调用汇总在线进程、事件统计、已装 Hook、镜像基址与下一步建议。',
    'Recommended start: one read-only call returning live processes, event stats, active hooks, image bases, and next steps.',
    {},
    { onlineProcesses: 1, focused: { bundleId: 'com.example.app', hooks: 2, totalEvents: 148 } },
  ),
  tool(
    'idh_list_processes',
    'read',
    '列出当前真实在线的目标进程及代际；空列表只表示暂无已注入 App 在运行，不代表手机离线。',
    'Lists live registered target processes and generations. Empty means no injected app is running, not an offline device.',
    {},
    { processes: [{ bundleId: 'com.example.app', pid: 4821, processGeneration: 'gen-12' }] },
  ),
  tool(
    'idh_list_capabilities',
    'read',
    '查询设备当前真实可用的 101 项能力目录（82 项进程内 + 19 项设备级含 6 项 Mode-0 零注入 Mach 观测）与参数说明。',
    'Inspects the live catalogue of 101 operations (82 in-process + 19 device-level incl. 6 Mode-0 Mach observers) and their input schemas.',
    { names: ['query_events', 'hook_inline'], detail: 'full' },
    { total: 101, operations: [{ name: 'query_events', readOnly: true }, { name: 'hook_inline', readOnly: false }] },
  ),
  tool(
    'idh_call_operation',
    'read / gate',
    '按精确名称调用任意设备或进程能力；只有单个进程在线时可省略代际自动绑定。改状态需传 allow_mutation=true。',
    'Invokes any discovered operation by exact name. Auto-binds a single online process; mutations require allow_mutation=true.',
    { operation: 'query_events', arguments: { category: 'sym', limit: 20 } },
    { ok: true, count: 2, _resolvedProcess: { bundleId: 'com.example.app', pid: 4821 } },
  ),
  tool(
    'idh_read_memory_chain',
    'read',
    '从绝对地址或 ASLR 偏移（如 main+0x12340）沿 64 位指针链最多读取 8 跳，并自动剥离 PAC 位。',
    'Follows up to 8 ARM64 pointer hops from an address or image+offset (e.g. main+0x12340), with optional PAC stripping.',
    { address: 'main+0x12340', offsets: [8, 24], read_bytes: 64 },
    { finalAddress: '0x10a420800', ascii: 'session-key...' },
  ),
  tool(
    'idh_batch_operations',
    'read / gate',
    '单次往返顺序执行 1–16 个操作，共享同一进程代际，并保留每一步的写确认门禁。',
    'Runs 1–16 operations sequentially in one round-trip with a shared process generation and per-step mutation gates.',
    { steps: [{ operation: 'get_stats' }, { operation: 'list_hooks' }] },
    { ok: true, results: [{ ok: true }, { ok: true }] },
  ),
  tool(
    'idh_process_snapshot',
    'read',
    '一次性拉取目标进程的运行状态、诊断信息或完整设置快照。',
    'Fetches a generation-fenced status, diagnostics, or settings snapshot for the target process.',
    { section: 'process' },
    { bundleId: 'com.example.app', byCategory: { sym: 14, net: 8 } },
  ),
  tool(
    'idh_export_events',
    'mutation',
    '按固定序号边界把归档事件导出到电脑本地 JSON 文件，避免大结果撑爆对话上下文。',
    'Exports retained events across a fixed sequence boundary to a local JSON file with SHA-256 metadata.',
    { bundleId: 'com.example.app', outputPath: './events.json', allow_mutation: true },
    { path: './events.json', count: 320, sha256: 'ab12...ef' },
  ),
  tool(
    'idh_pull_trace',
    'mutation',
    '分页拉取完整的 QBDI 指令轨迹（含寄存器与可选访存记录）并落盘为本地 JSONL。',
    'Drains all pages of a completed QBDI trace (registers and optional memory accesses) to a local JSONL file.',
    { outputPath: './trace.jsonl', allow_mutation: true },
    { path: './trace.jsonl', instructions: 16384, sha256: '9f3c...11' },
  ),
  tool(
    'idh_analyze_trace',
    'read',
    '纯电脑端离线分析轨迹：识别 VMP 分发器与查表（vmp）、反向污点切片（slice）或双轨迹首分叉对比（diff）。',
    'Pure desktop trace analysis: VMP dispatcher & LUT detection (vmp), backward taint slicing (slice), or trace diffing (diff).',
    { mode: 'vmp', path: './trace.jsonl' },
    { dispatchers: 1, lutCandidates: 2, hotspotWindows: 3 },
  ),
  tool(
    'idh_list_skills',
    'read',
    '列出本机内置的 7 套 iOS 逆向与取证分析技能（纯本地只读，不访问手机）。',
    'Lists the 7 bundled/auto-updated iOS reverse-engineering playbooks (local read-only).',
    {},
    { skills: ['signature-and-token-recovery', 'static-linked-crypto', 'dynamic-hook-and-trace'] },
  ),
  tool(
    'idh_get_skill',
    'read',
    '按名称读取指定分析技能的完整步骤说明，让 AI 按既定方法论开展分析。',
    'Reads the full playbook for a named skill before running a complex investigation.',
    { name: 'signature-and-token-recovery' },
    { name: 'signature-and-token-recovery', content: '# Signature & Token Recovery ...' },
  ),
];
