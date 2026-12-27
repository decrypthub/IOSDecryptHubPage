// 技术文章（news）数据源。
// 技术文章与正式发布说明：区分已交付能力和后续规划。
// content 为 markdown，双语。
//
// LEGACY_SLUG_ALIASES：历史文章 slug → 本文 slug，保证旧 #/<slug> 链接不 404。

export const LEGACY_SLUG_ALIASES = {
  'how-it-works-architecture': 'deep-dive',
  'hook-engine-inventory': 'deep-dive',
  'crypto-capture-semantics': 'deep-dive',
  'jailbreak-hiding-surface': 'deep-dive',
  'network-capture-layers': 'deep-dive',
  'macho-dump-internals': 'deep-dive',
  'mcp-static-analysis-tools': 'deep-dive',
  'architecture-overview': 'deep-dive',
  'crypto-capture': 'deep-dive',
  'anti-detection-and-network': 'deep-dive',
  'dump-and-mcp-analysis': 'deep-dive',
};

export const NEWS_ARTICLES = [
  {
    slug: 'v1-27-6-independent-projects',
    date: '2026-10-26',
    tag: '更新',
    tagEn: 'Release',
    title: 'v1.27.6：巨魔与越狱独立维护，越狱改用整包更新',
    summary: '两个公开项目分别发布；巨魔维持既有能力，越狱按环境提供完整 deb，交给包管理器统一升级。',
    content: `巨魔版由 [IOSDecryptHubTrollStore](https://github.com/decrypthub/IOSDecryptHubTrollStore/releases/tag/v1.27.6) 维护，继续提供现有注入、Web / MCP 与脱壳能力。

越狱版由 [IOSDecryptHub](https://github.com/decrypthub/IOSDecryptHub/releases/tag/v1.27.6) 维护，基于组织正式完整 v1 源码构建 Manager、Loader、一次性管理 daemon 和引擎。rootless 与 RootHide 分别提供适配的完整 deb。

在 Sileo / Zebra 添加 https://ios.decrypthub.com 后刷新源，升级 IOSDecryptHub 完整包。v1.27.6 的 Manager 按包架构检查 APT 版本，更新和回退交给包管理器；旧单引擎替换路径已移除。源公钥与包 ID 沿用既有配置，保留旧版本。

后续越狱版将参考 Android 项目改造常驻分析服务与手机 UI，并增加 Inline Hook / Trace。本次维护更新不包含这些新能力，当前 daemon 仍在处理请求后退出。已完成 Mac 回归与完整包构建检查，尚未进行手机安装升级验收。`,
    en: {
      title: 'v1.27.6: independent editions and complete jailbreak updates',
      summary: 'Separate public releases. TrollStore retains existing capabilities; jailbreak users update complete deb packages through their package manager.',
      content: `The [TrollStore edition](https://github.com/decrypthub/IOSDecryptHubTrollStore/releases/tag/v1.27.6) retains its existing injection, Web / MCP and dumping capabilities.

The [jailbreak edition](https://github.com/decrypthub/IOSDecryptHub/releases/tag/v1.27.6) packages Manager, Loader, the one-shot management daemon and engine together, with separate rootless and RootHide builds. Add https://ios.decrypthub.com in Sileo / Zebra and refresh to update the complete package. The package ID and repository signing key remain compatible; old versions are retained.

Version checks now use the APT index for the installed package architecture. Installation and rollback belong to the package manager; standalone engine replacement is removed. Persistent phone analysis services, a new Manager, Inline Hook and Trace remain future work. Mac regression and package checks passed; device installation and upgrade have not been verified.`,
    },
  },
  {
    slug: 'deep-dive',
    date: '2026-08-04',
    tag: '研究',
    tagEn: 'Research',
    title: 'IOSDecryptHub：免越狱看清加解密，兼砸壳与 MCP',
    summary: '免越狱注入目标进程，在系统 API 调用点记录加解密、网络、Keychain 等行为：取到密钥、IV、明文与调用栈，按时间窗关联成因果链，并作为 44 个 MCP 工具经 idh 提供给 AI 客户端。',
    content: `IOSDecryptHub 免越狱注入进目标进程，站在系统 API 的调用点上，记录真实发生的参数、结果和调用栈——覆盖加解密、网络、文件、Keychain 与动态加载。数据流为：hook → 语义化捕获 → 分类日志 → HTTP/MCP 服务 → idh 网关 → AI 客户端。

## 网络请求与响应

捕获 \`NSURLSession\` 的请求与响应，method、URL、请求头、请求体、响应体记录在同一条里。数据取自 App 自己的调用链，明文在进入 TLS 之前，不经过代理、不依赖证书、与 pinning 无关。分三层，统一受 \`DH_CAP_NETWORK\` 开关控制。

completion 型是主流用法。swizzle \`dataTaskWithRequest:completionHandler:\`、\`dataTaskWithURL:completionHandler:\`、\`uploadTaskWithRequest:fromData:completionHandler:\`，把 completion block 包一层——闭包捕获原方法的 request，响应到达时请求体、URL、头依然可读，请求与响应天然配对。包装体 \`@try/@catch\`，日志失败不影响原 block。

delegate 型任务没有 completion，请求只在 \`-[NSURLSessionTask resume]\` 可见；swizzle resume 从 \`task.currentRequest\` 取数。与第一层去重靠 \`objc_setAssociatedObject\`：completion 已配对的 task 打标记，resume 命中标记即跳过，一个任务只记一次。

App 自带 OpenSSL/BoringSSL、不走系统 TLS 时，fishhook \`SSL_write\` / \`SSL_read\` 抓明文字节流，\`void *ssl\` 占位不解析会话。系统 TLS 不经 App 的 import slot，这一层多不命中，定位为 best-effort 补充。网络记录锚定请求构建时刻的时间戳与线程号，不是响应到达时刻——见跨事件关联。

## 加解密：算法、密钥与明文

六族全覆盖，每次调用记录算法、模式、padding、key、IV 与明文/密文，输出形如 \`AES-256-CBC · encrypt · PKCS7\`。key 与 IV 在原函数执行前从缓冲区读取，此时仍是原始材料。

- 摘要：MD2/4/5、SHA1/224/256/384/512，一次性与流式（Init/Update/Final）都覆盖；流式用 ctx 指针关联一个累积缓冲，Final 时产出完整明文加摘要。
- HMAC：\`CCHmac\` 一次性 + \`CCHmacInit/Update/Final\` 流式。
- 对称：\`CCCrypt\` 一次性 + \`CCCryptorCreate/CreateWithMode/Update/Final/Release\` 流式。
- 非对称：\`SecKeyCreateSignature\` / \`SecKeyVerifySignature\` / \`SecKeyCreateEncryptedData\` / \`SecKeyCreateDecryptedData\`。
- KDF：\`CCKeyDerivationPBKDF\`，输入含口令明文、salt 与迭代次数，派生密钥调用后可读。
- OpenSSL EVP：\`EVP_EncryptInit_ex/_ex2\`、\`EVP_DecryptInit_ex/_ex2\`、\`EVP_CipherInit_ex/_ex2\` 及对应 Update/Final，外加 \`EVP_CIPHER_CTX_ctrl\`（AEAD 的 AAD/tag）。符号只在目标自身链接 libcrypto 时才出现在导入表。

\`CCCrypt\` 八个参数按序翻译：算法名由 \`alg\` 枚举加 \`keyLen\` 组合，模式与 padding 由 \`options\` 位判定，操作位决定 input 还是 output 标为明文。

\`\`\`
CCCrypt(op, alg, options, key, keyLen, iv, dataIn, ...)
        └ 0/1  └ AES/DES  └ ECB|PKCS7   └ 读取   └ keyLen=32 → AES-256
\`\`\`

流式对称走 Create→Update→Final 状态机，以 \`CCCryptorRef\` 为 key 维护会话表：Create 记算法/模式/key/iv，Update 追加分片不落记录，Final 拼出完整明文密文并输出一条，Release 删会话。App 反复 Update 却不 Final 的会话由 Release 钩子回收，会话表不会无限增长。

非对称算法参数是一个 CFDictionary，用 \`CFDictionaryGetValue\` 取 \`kSecAttrKeyType\`、\`kSecAttrKeySizeInBits\`、\`kSecAttrKeyClass\`，拼出 \`RSA-2048 PKCS1v15-SHA256\`、\`EC secp256r1\`；SecKeyRef 保持不透明，只记地址与用途。EVP 侧用 \`dlsym\` 懒解析 \`EVP_CIPHER_get0_name\` / \`_key_length\` / \`_iv_length\`，调原版辅助函数取算法名与长度，兼容 OpenSSL 1.1/3.x。

## 跨事件关联

以一次网络请求为锚（\`net_seq\`），聚合同一时间窗内的加解密与 Keychain 事件，按 \`deltaMs\` 排序；请求头 base64 解码为 hex 后与各事件的加密输出比对，定位它由哪次加密产生（默认扫全部 base64 头，\`X-Validator\` 优先，也可指定单个头）。

关键在时间锚点：网络记录存的 \`timestampMs\` / \`threadId\` 是请求构建时刻的值，不是响应到达时刻。慢请求若用响应时刻做锚点，会把同期加解密事件挤出关联窗口。由此，一次登录请求的签名、加密、写 Keychain 落在同一条因果链上。聚合与反查由 \`correlate_request\` 执行。

## 运行时交叉引用与符号

把运行时地址还原成语义。所有内存读取走 \`vm_read_overwrite\`，不可读页返回错误、绝不崩溃。工具按 tier 组织：

| tier | 工具 | 回答 |
|---|---|---|
| 0 | \`get_macho_info\` / \`list_images\` / \`list_imports\` | 镜像、导入符号、dyld 地图 |
| 0 | \`disassemble\` / \`analyze_function\` / \`disassemble_function\` | 字节或地址反汇编成结构化指令 |
| 1 | \`find_xrefs\` | 谁调用了它 |
| 2 | \`find_string_refs\` / \`find_selector_refs\` | 谁引用字符串 / 谁发这个 selector |
| 3 | \`find_function_refs\` / \`list_functions\` | 调用图 / 函数清单 |
| 4 | \`objc_resolve_imp\` / \`find_objc_methods\` | selector 当前 IMP / runtime 方法实体 |

\`find_xrefs\` 只认直接 \`bl\`：线性扫 \`__text\` 收集调用点，目标落在 import stub 区则经运行时已绑定的 GOT 加 \`dladdr\` 还原真实符号；\`resolved_name\` 反映运行时真正到达的目标，若该导入已被 fishhook 改写会如实显示 hook 符号。\`find_string_refs\` 识别 ADRP+ADD（直接）与 ADRP+LDR 指针槽（间接），落在字符串 section 才记，局部窗口按寄存器缓存最近 ADRP 页、寄存器被写即失效，不做跨基本块数据流。\`find_selector_refs\` 覆盖经典 selref 加载加 \`objc_msgSend\`（x1 状态机）与现代 \`__objc_stubs\` 两条路径，裸 selref 加载不报。四个扫描工具单次最多扫 48MB \`__text\`，响应带 \`next_scan_offset\`，没扫完须翻页。

反汇编内嵌 Capstone 5.0.1（仅 ARM/AArch64）。每条指令除 mnemonic/op_str 外返回结构化操作数、显式读写寄存器与控制流分组；ARM64 的 MOVZ/MOVN/MOVK 额外给常量重建（value/known_mask/complete），常量跟踪只在当前线性指令流内有效，遇控制流或寄存器覆盖即标 \`complete=false\`。\`disassemble_function\` 优先用 \`LC_FUNCTION_STARTS\` 归一化函数边界，响应带 \`boundary_source\` / \`confidence\`。\`objc_resolve_imp\` 只返回 selector 当前 IMP，声明 \`original_imp_known=false\`，不宣称恢复 swizzle 前的实现。

运行时 xref 比静态文件多三个信息源：dyld 已完成 rebase 与 bind，GOT 中为真实地址；\`dladdr\` 映射回镜像与最近符号；可直接问 runtime 某 selector 当前执行哪段代码。xref 的答案由 \`0x1029ac000\` 变为 \`-[SessionCipher encrypt:]+0x88\`。

## MCP 服务与 idh 网关

设备端内嵌 MCP 服务，将上述能力暴露为 44 个工具，复用 dylib 内嵌 HTTP 的 \`POST /api/mcp\`（Streamable HTTP + JSON-RPC 2.0，支持 initialize/tools/list/tools/call，会话经 \`Mcp-Session-Id\` 头维护，不额外占端口；默认 8088，占用时在 8088..8108 内选空闲端口）。

分析入口在 PC，\`idh\` 做连接与桥接。不做自动发现：注入场景控制不了宿主 Info.plist，Bonjour/mDNS 会静默失败，设备 IP 与端口从面板或诊断人工获取，\`idh connect <设备IP>:8088\` 手动指定并持久化。桥接把 HTTP MCP 转成 stdio，供 Claude / Codex 配置；聚合网关暴露固定工具集 \`idh_list_devices\` / \`idh_list_tools\` / \`idh_get_tool_schema\` / \`idh_call_tool\` / \`idh_get_panel_url\`，设备上下线不会让客户端缓存的 tools/list 失效。

两个约束：改状态的工具（\`set_pause\`、\`start_dump\`）必须显式传 \`allow_mutation=true\`，透明代理在 schema 里强制加这个必填字段；\`export_events\` 以 \`snapshot_until_seq\` 固定上界、\`next_after_seq\` 翻页直到 \`has_more=false\`，导出期间新事件不造成重复或漂移。

## Hook 机制

三种手段互补：fishhook 改写 GOT 与符号指针，覆盖 C 函数；ObjC method swizzle 在 runtime 换 IMP，覆盖 Objective-C 方法；dlsym 重定向拦截 \`dlsym(RTLD_DEFAULT, ...)\` 的动态取址，命中已 hook 符号时返回 wrapper 地址，堵住绕过 GOT 的旁路。

三者只改指针、不改指令。免越狱侧载拿不到 \`dynamic-codesigning\` entitlement，内核拒绝分配可执行内存，inline hook 物理上不可用——因此 TrollStore 与越狱加载器两条注入路线行为一致。每个 hook 安装后自检，失败的符号上报健康模块，\`/api/stats\` 与 MCP \`get_diag\` 可见安装/失败计数，装不上静默降级不崩溃。

## 砸壳

App Store 二进制的 \`__TEXT\` 由 FairPlay 加密（\`LC_ENCRYPTION_INFO_64\` 标记 \`cryptid=1\`），运行时内存里已是明文。砸壳是一次导出，四步：

1. \`_dyld_image_count\` / \`_dyld_get_image_header\` 枚举镜像，过滤主 bundle 内主程序与 Frameworks（排除系统库），读 \`LC_ENCRYPTION_INFO_64\` 确认 \`cryptid=1\` 才进入。
2. 进程内镜像有 rebase slide，不能整段 memcpy；复制文件头与全部 load commands 后，除 \`__LINKEDIT\` 外的段按 \`fileoff\` 把对应内存页写回（地址减 slide 才是段的内存起点）。
3. \`__LINKEDIT\`（符号表、字符串表、dyld info）在磁盘上本就是明文，从原文件直拷。
4. \`cryptid\` 置 0，并把加密段的 \`filesize\` 展开为真实大小，避免静态分析器读到截断的 \`__text\`。

产物可直接进 IDA / Ghidra / class-dump，跳过 \`SC_Info\` 与 FairPlay 残留避免误导重签工具。砸壳在 \`dump_manager\` 里作为异步任务执行，专用队列轮询状态，不阻塞 HTTP 与 hook 线程。\`PlugIns/*.appex\` 是独立进程，主进程未加载就砸不到。

## 进程内伪装

在 App 的检测点上回答一致的假答案，覆盖四类检测面；每个 swizzle 都带"配置为空则透传原实现"的守卫，不配置就不干预。

- 文件：\`hooked_open\` 命中路径黑名单（\`/var/jb\`、\`/bin/bash\`、\`libjailbreak.dylib\` 等）返回 ENOENT；access/stat 与 open 走同一判定，三条探测路径答案一致。
- dyld：\`_dyld_get_image_name\` 与 \`dladdr\` 命中黑名单镜像时返回无害占位名、抹掉 \`dli_fname\`，每条只记一次。
- ObjC：\`-[UIApplication canOpenURL:]\` 对 \`cydia\` 等 scheme 返回 NO；\`UIDevice\`、\`NSProcessInfo.operatingSystemVersion\`、\`ASIdentifierManager.advertisingIdentifier\` 返回配置值，支持随机化。
- 反调试：\`ptrace\` 的 \`PT_DENY_ATTACH\` 拦截，\`sysctl\` 的 \`KERN_PROC_PID\` 查询开启伪装时清 \`P_TRACED\` 位后返回。

所有隐藏只作用于本进程的 API 返回值，跨 App、系统服务、服务端画像不受影响。

## 存储、噪声与稳定性

\`DHLogStore\` 为每个分类维护独立环形缓冲，一类高频事件挤不爆别的类。\`MGCopyAnswer\` 这类高频系统调用按噪声规则分到独立噪声板（crypto/sys 两块独立开关），不进主事件流，面板上是收敛过的业务信号，噪声板仍可单独查询。落盘用常开 append 句柄加滚动归档，App 崩溃或被杀重启后仍可取回全量，断连不清空。

不崩溃是底线：不可信内存读取走 \`vm_read_overwrite\` 或 \`@try/@catch\`，hook 函数内禁止耗时 I/O，分配失败必须检查，日志与网络失败静默降级。

## 边界与限制

- 只覆盖可改写的导入符号与 ObjC 方法；静态链接、私有路径或未触发的 API 不产生事件，"没看到"不等于"不存在"。
- MCP 工具受变体（dev/trollstore/rootless）、目标镜像与设备环境影响，动手前先 \`get_capabilities\` 握手。
- 进程内伪装只改本进程的 API 返回值，不是隐身。
- HTTP 与 MCP 无身份认证，仅限可信局域网，不要暴露公网。
- 事件可能包含 key、IV、明文、token，按敏感材料处理。`,
    en: {
      title: 'IOSDecryptHub: see the crypto without a jailbreak — plus dumping and MCP',
      summary: 'Injects into the target process without a jailbreak and records crypto, network and Keychain behavior at system-API call sites: captures keys, IVs, plaintext and call stacks, correlates them into causal chains by time window, and exposes 44 MCP tools to AI clients via idh.',
      content: `IOSDecryptHub injects into the target process without a jailbreak and records the real arguments, results and call stacks at system-API call sites — across crypto, network, file, Keychain and dynamic loading. The data flow: hook → semantic capture → categorized logs → HTTP/MCP service → idh gateway → AI clients.

## Network requests and responses

Captures \`NSURLSession\` requests and responses — method, URL, headers, body, response body in one record. Data comes from the app's own call chain, plaintext before TLS, so no proxy, no certificate, pinning-agnostic. Three layers, all gated by \`DH_CAP_NETWORK\`.

Completion-handlers are the mainstream usage. Swizzle \`dataTaskWithRequest:completionHandler:\`, \`dataTaskWithURL:completionHandler:\` and \`uploadTaskWithRequest:fromData:completionHandler:\`, wrapping the completion block — the closure captures the original request, so when the response arrives the body, URL and headers are still readable and request pairs with response. The wrapper is \`@try/@catch\` guarded; a logging failure never touches the original block.

Delegate-style tasks have no completion block; the request is visible only at \`-[NSURLSessionTask resume]\`. Swizzle resume and read \`task.currentRequest\`. Dedup against layer one uses \`objc_setAssociatedObject\`: tasks already paired by completion carry a mark, resume skips marked ones — one task, one record.

When an app bundles OpenSSL/BoringSSL and bypasses system TLS, fishhooked \`SSL_write\` / \`SSL_read\` capture the plaintext byte stream, with \`void *ssl\` as an opaque placeholder. System TLS never passes through app import slots, so this layer often misses — positioned as best-effort. A network record is anchored at request-construction time, not response arrival — see correlation below.

## Crypto: algorithm, key, plaintext

Six families, fully covered. Each call records algorithm, mode, padding, key, IV and plaintext/ciphertext, formatted as \`AES-256-CBC · encrypt · PKCS7\`. Key and IV are read from the buffer before the original call runs, while the raw material is still there.

- Digest: MD2/4/5, SHA1/224/256/384/512, one-shot and streaming (Init/Update/Final); streaming keys an accumulation buffer to the ctx pointer and emits full plaintext plus digest at Final.
- HMAC: one-shot \`CCHmac\` + streaming \`CCHmacInit/Update/Final\`.
- Symmetric: one-shot \`CCCrypt\` + streaming \`CCCryptorCreate/CreateWithMode/Update/Final/Release\`.
- Asymmetric: \`SecKeyCreateSignature\` / \`SecKeyVerifySignature\` / \`SecKeyCreateEncryptedData\` / \`SecKeyCreateDecryptedData\`.
- KDF: \`CCKeyDerivationPBKDF\` — passphrase plaintext, salt and iteration count in the arguments; the derived key is readable afterward.
- OpenSSL EVP: \`EVP_EncryptInit_ex/_ex2\`, \`EVP_DecryptInit_ex/_ex2\`, \`EVP_CipherInit_ex/_ex2\` with their Update/Final, plus \`EVP_CIPHER_CTX_ctrl\` (AEAD AAD/tag). Symbols appear only when the target itself links libcrypto.

The eight \`CCCrypt\` arguments are translated in order: algorithm name from the \`alg\` enum plus \`keyLen\`, mode and padding from \`options\` bits, the op bit deciding whether input or output is the plaintext.

\`\`\`
CCCrypt(op, alg, options, key, keyLen, iv, dataIn, ...)
        └ 0/1  └ AES/DES  └ ECB|PKCS7   └ read   └ keyLen=32 → AES-256
\`\`\`

Streaming symmetric runs a Create→Update→Final state machine with a session table keyed by \`CCCryptorRef\`: Create records algorithm/mode/key/iv, Update appends chunks without a record, Final reassembles full plaintext/ciphertext and emits one record, Release destroys the session. A session that Updates but never Finals is reclaimed via the Release hook, so the table never grows unbounded.

The asymmetric algorithm parameter is a CFDictionary; \`CFDictionaryGetValue\` pulls \`kSecAttrKeyType\`, \`kSecAttrKeySizeInBits\` and \`kSecAttrKeyClass\` to build \`RSA-2048 PKCS1v15-SHA256\` or \`EC secp256r1\`; the SecKeyRef stays opaque. EVP lazily resolves \`EVP_CIPHER_get0_name\` / \`_key_length\` / \`_iv_length\` via \`dlsym\` and calls the originals — compatible with OpenSSL 1.1/3.x.

## Cross-event correlation

Anchored on a network request (\`net_seq\`), crypto and Keychain events in the same time window are aggregated and sorted by \`deltaMs\`; request headers are base64-decoded to hex and matched against each event's crypto output to locate which encryption produced them (all base64 headers by default, \`X-Validator\` first, or one named header).

The anchor matters: a network record's \`timestampMs\` / \`threadId\` are request-construction values, not response-arrival. Anchoring a slow request by response time would push same-window crypto out of range. One login's signature, encryption and Keychain write thus land on one causal chain. \`correlate_request\` performs the aggregation and reverse-match.

## Runtime xref and symbols

Turns runtime addresses into semantics. Every memory read goes through \`vm_read_overwrite\`; an unreadable page returns an error, never a crash. Tools are tiered:

| tier | tools | answers |
|---|---|---|
| 0 | \`get_macho_info\` / \`list_images\` / \`list_imports\` | images, imports, the dyld map |
| 0 | \`disassemble\` / \`analyze_function\` / \`disassemble_function\` | bytes or addresses into structured instructions |
| 1 | \`find_xrefs\` | who calls it |
| 2 | \`find_string_refs\` / \`find_selector_refs\` | who references a string / sends a selector |
| 3 | \`find_function_refs\` / \`list_functions\` | call graph / function inventory |
| 4 | \`objc_resolve_imp\` / \`find_objc_methods\` | a selector's current IMP / runtime method entities |

\`find_xrefs\` recognizes direct \`bl\` only: linearly scans \`__text\` for call sites; targets in import-stub regions resolve through the runtime-bound GOT plus \`dladdr\`, and \`resolved_name\` reflects the true runtime destination — a fishhooked import shows the hook symbol honestly. \`find_string_refs\` handles ADRP+ADD (direct) and ADRP+LDR pointer slots (indirect), recording only hits in string sections; a local window caches the latest ADRP page per register and invalidates on register writes — no cross-basic-block dataflow. \`find_selector_refs\` covers both the classic selref-load + \`objc_msgSend\` (x1 state machine) and the modern \`__objc_stubs\` path; bare selref loads do not count. The four scan tools cap at 48MB of \`__text\` per call and return \`next_scan_offset\` — page on if unfinished.

Disassembly embeds Capstone 5.0.1 (ARM/AArch64 only). Beyond mnemonic/op_str, each instruction carries structured operands, explicit read/write registers and control-flow groups; ARM64 MOVZ/MOVN/MOVK adds constant reconstruction (value/known_mask/complete), tracked only within the current linear stream and marked \`complete=false\` on control flow or register clobber. \`disassemble_function\` normalizes boundaries via \`LC_FUNCTION_STARTS\` with \`boundary_source\` / \`confidence\`. \`objc_resolve_imp\` returns only the selector's current IMP, declaring \`original_imp_known=false\`.

Runtime xref has three sources static files lack: dyld has finished rebase and bind so the GOT holds real addresses; \`dladdr\` maps back to image and nearest symbol; the runtime can be asked which code a selector currently runs. An xref answer goes from \`0x1029ac000\` to \`-[SessionCipher encrypt:]+0x88\`.

## MCP service and the idh gateway

The device embeds an MCP server exposing these capabilities as 44 tools over the dylib's embedded HTTP at \`POST /api/mcp\` (Streamable HTTP + JSON-RPC 2.0, initialize/tools/list/tools/call, sessions via the \`Mcp-Session-Id\` header, no extra port; default 8088, first free port in 8088..8108 on conflict).

The analysis entry point is on the PC; \`idh\` connects and bridges. No auto-discovery: an injected context cannot control the host Info.plist, so Bonjour/mDNS fails silently; device IP and port come from the panel or diagnostics, and \`idh connect <device-ip>:8088\` specifies and persists it. Bridging turns HTTP MCP into stdio for Claude / Codex; the aggregate gateway exposes a fixed toolset \`idh_list_devices\` / \`idh_list_tools\` / \`idh_get_tool_schema\` / \`idh_call_tool\` / \`idh_get_panel_url\`, so devices coming and going never invalidate the client-cached tools/list.

Two rails: mutating tools (\`set_pause\`, \`start_dump\`) require an explicit \`allow_mutation=true\`, enforced by the transparent proxy as a required schema field; \`export_events\` pins an upper bound with \`snapshot_until_seq\` and pages via \`next_after_seq\` until \`has_more=false\`, so events arriving mid-export cause no dupes or drift.

## Hook mechanism

Three complementary mechanisms: fishhook rewrites GOT and symbol pointers for C functions; ObjC method swizzle swaps IMPs at runtime for Objective-C methods; dlsym redirection intercepts \`dlsym(RTLD_DEFAULT, ...)\` and returns the wrapper address for hooked symbols, closing the GOT-bypass path.

All three change pointers, never instructions. Non-jailbreak sideloading has no \`dynamic-codesigning\` entitlement; the kernel refuses executable memory allocation, so inline hooks are physically impossible — which is why TrollStore and the jailbreak loader behave identically. Each install self-checks; failed symbols report to the health module, and install/failure counts are visible in \`/api/stats\` and MCP \`get_diag\` — a failed install degrades silently, never crashes.

## Dumping

An App Store binary's \`__TEXT\` is FairPlay-encrypted (\`LC_ENCRYPTION_INFO_64\` with \`cryptid=1\`), but runtime memory is already plaintext. Dumping is an export, in four steps:

1. Enumerate images via \`_dyld_image_count\` / \`_dyld_get_image_header\`, filter to main-bundle binaries and Frameworks (system libraries excluded), read \`LC_ENCRYPTION_INFO_64\` and proceed only when \`cryptid=1\`.
2. In-memory images carry a rebase slide, so no blind memcpy; copy the header and all load commands, then for every segment except \`__LINKEDIT\` write back the mapped pages at \`fileoff\` (subtracting the slide yields the memory origin).
3. \`__LINKEDIT\` (symbol table, string table, dyld info) is plaintext on disk — copy it from the original file.
4. Clear \`cryptid\` and expand the encrypted segment's \`filesize\` to its real size, so static analyzers don't read a truncated \`__text\`.

The artifact goes straight to IDA / Ghidra / class-dump, skipping \`SC_Info\` and FairPlay leftovers so resigning tools aren't misled. Dumping runs as an async task in \`dump_manager\` on a dedicated queue, never blocking HTTP or hook threads. \`PlugIns/*.appex\` are separate processes the main process never loaded.

## In-process spoofing

Answers consistent fake questions at the app's detection points; every swizzle carries an "empty config → pass through" guard, so nothing is touched unless configured.

- File: \`hooked_open\` returns ENOENT on blacklisted paths (\`/var/jb\`, \`/bin/bash\`, \`libjailbreak.dylib\`, ...); access/stat share the predicate with open, so all three probes agree.
- dyld: \`_dyld_get_image_name\` and \`dladdr\` return a harmless placeholder / erase \`dli_fname\` for blacklisted images, logged once each.
- ObjC: \`-[UIApplication canOpenURL:]\` returns NO for schemes like \`cydia\`; \`UIDevice\`, \`NSProcessInfo.operatingSystemVersion\` and \`ASIdentifierManager.advertisingIdentifier\` return configured values, with randomization.
- Anti-debug: \`ptrace\`'s \`PT_DENY_ATTACH\` is intercepted; \`sysctl\` \`KERN_PROC_PID\` clears the \`P_TRACED\` flag before returning when spoofing is on.

All hiding acts only on this process's API return values; cross-app calls, system services and server-side profiling are unaffected.

## Storage, noise, stability

\`DHLogStore\` keeps an independent ring buffer per category, so one hot category cannot starve others. High-frequency syscalls like \`MGCopyAnswer\` divert by rule to separate noise boards (crypto/sys toggled independently) off the main feed; the panel shows narrowed business signal, the noise boards stay separately queryable. Disk persistence uses an always-open append handle plus rolling archives — a crash or kill still yields the full history on restart; disconnection clears nothing.

No-crash is the floor: untrusted memory reads go through \`vm_read_overwrite\` or \`@try/@catch\`, hook bodies do no expensive I/O, allocation failures are checked, and logging/network failures degrade silently.

## Boundaries and limits

- Only rebindable imports and ObjC methods are covered; statically linked code, private paths or untriggered APIs produce no events — "not observed" is not "absent".
- MCP tools depend on variant (dev/trollstore/rootless), target image and device — handshake with \`get_capabilities\` first.
- In-process spoofing only changes this process's API return values; it is not invisibility.
- HTTP and MCP have no authentication — trusted LAN only, never the public internet.
- Events may contain keys, IVs, plaintext and tokens — handle as sensitive material.`,
    },
  },
{
  "slug": "v1-28-50-jailbreak",
  "date": "2026-11-18",
  "tag": "更新",
  "tagEn": "Release",
  "title": "越狱版 v1.28.50：双架构整包与原调用现场跟踪",
  "summary": "Rootless、RootHide 整包正式发布到 GitHub 与签名 APT 源，完成双机实测；巨魔版继续独立维护。",
  "content": "[下载与完整发布说明](https://github.com/decrypthub/IOSDecryptHub/releases/tag/v1.28.50)。在 Sileo / Zebra 添加 https://ios.decrypthub.com/，刷新源并升级 com.iosdecrypthub。请选择 Rootless 或 RootHide 对应的完整 deb，Manager、Loader、daemon、分析引擎及运行时资源一并更新。\n\n### 本次交付\n\n结构化事件、调用身份与关联、固定 ABI 校验、Inline Hook、QBDI 原调用现场跟踪、PAC 适配和原生栈展开。有界 GCD、notify、source / timer、NSOperation 关联，以及默认关闭的 Swift Task 和经现场校准的私有 dispatch callback 观察，分别报告实际看到的生命周期证据。\n\n新增显式准备的 live-native-control，在支持的固定 GPR C / C++ / ObjC ABI 下，原线程执行 native helper，并从真实返回、公开异常 landing pad 或已观测的 setjmp continuation 恢复现场跟踪。支持近距岛与专属 Mach BRK，原生系统 helper 保持 opaque。具体边界见发布说明。\n\n### 验证与版本选择\n\n两种资产使用同一已验收源码的最终构建，完成 Rootless、RootHide 真机安装、完整回归、近距与强制 Mach 自检，以及真实 App 原调用与 HTTP 请求关联验证；完整包 CI 和 ARM64 原生控制流 CI 均通过。Release 附有 SHA256SUMS。\n\n原包 ID、公钥及历史 APT 包保留。巨魔版仍为独立维护的 v1.27.6。旧单引擎更新器的 releases/latest 继续兼容；越狱版请使用本页明确的 v1.28.50 入口或 APT。网页工具示例不代表所有变体的完整工具集合，请以设备 get_capabilities 和 tools/list 为准。",
  "en": {
    "title": "Jailbreak v1.28.50: complete packages and live native tracing",
    "summary": "Rootless and RootHide packages are available on GitHub and the signed APT repository after testing on both devices. TrollStore remains independent.",
    "content": "[Downloads and full release notes](https://github.com/decrypthub/IOSDecryptHub/releases/tag/v1.28.50). Add https://ios.decrypthub.com/ in Sileo / Zebra, refresh, and upgrade com.iosdecrypthub with the package for your environment. Each complete deb includes Manager, Loader, daemon, engine, and runtime resources.\n\n### Delivered capabilities\n\nStructured events, call identity and correlation, fixed ABI validation, Inline Hook, live QBDI tracing, PAC support, and native stack unwinding. Bounded GCD, notify, source / timer, and NSOperation correlation is complemented by opt-in Swift Task and calibrated private dispatch callback observation. Missing lifecycle evidence remains unresolved.\n\nThe explicitly prepared live-native-control mode executes native helpers on the original thread and resumes tracing at actual returns, public exception landing pads, or observed setjmp continuations within supported fixed GPR C / C++ / ObjC ABIs. It supports near islands and dedicated Mach BRK recovery. Native system helpers remain opaque; see the release notes for exact limits.\n\n### Verification and editions\n\nBoth published assets are the final tested build of the same source. Rootless and RootHide passed installation, existing regressions, near / forced-Mach self-tests, and actual App call / HTTP correlation checks. Complete-package and ARM64 native-control CI passed. SHA256SUMS is attached to the Release.\n\nThe package ID, signing key, and historical APT packages are retained. TrollStore remains at v1.27.6. The legacy single-engine releases/latest endpoint is preserved; use the explicit v1.28.50 page or APT for jailbreak updates. Query device get_capabilities and tools/list for its complete tool set."
  }
},
{
  "slug": "v1-28-52-jailbreak",
  "date": "2026-11-20",
  "tag": "更新",
  "tagEn": "Release",
  "title": "越狱版 v1.28.52：设备会话与摘要保存",
  "summary": "Rootless、RootHide 整包支持设备端保存会话摘要，并在主动结束后确认尾部。",
  "content": "[完整发布说明](https://github.com/decrypthub/IOSDecryptHub/releases/tag/v1.28.52)。在 Sileo 或 Zebra 刷新 IOSDecryptHub 源后，选择 Rootless 或 RootHide 对应的完整包。\n\n在 Manager 的应用菜单打开「会话」。启用后，手机保存有界摘要，目标退出后仍可查看。通过已配对的本机转发与只读凭证，idh-cli 0.8.0 也可读取已保存的会话。\n\n两种越狱环境均用仓内测试宿主核对了直接退出与主动结束。四组退出前后记录一致，序号连续。主动结束的两组确认最终序号，直接退出的两组显示尾部未确认。",
  "en": {
    "title": "Jailbreak v1.28.52: on-device session history",
    "summary": "Rootless and RootHide packages retain session summaries and confirm the final sequence when a session is closed from Manager.",
    "content": "[Full release notes](https://github.com/decrypthub/IOSDecryptHub/releases/tag/v1.28.52). Refresh the IOSDecryptHub repository in Sileo or Zebra and use the complete package for Rootless or RootHide.\n\nOpen Sessions from an app's menu in Manager. When enabled, the device keeps a bounded set of summaries that remain available after the app exits. idh-cli 0.8.0 can read saved sessions with a paired local forward and a read-only credential.\n\nAn owned test app exercised forced exit and orderly close on both jailbreak variants. All four cases retained identical, contiguous records after exit. Orderly close confirmed the final sequence. Forced exit left the final sequence unconfirmed."
  }
},
{
  "slug": "v2-0-0-ai-agent-release",
  "date": "2026-12-16",
  "tag": "更新",
  "tagEn": "Release",
  "title": "IOSDecryptHub v2.0.0 & idh-cli 2.0.0：面向 AI Agent 的运行时取证与逆向分析架构",
  "summary": "设备侧解耦为独立 idh.device/1 领域能力服务，电脑端移除 Web 面板并收敛为专供 AI Agent 的标准 MCP 与 CLI 网关；Rootless / RootHide 完整包与 PyPI 同步发布。",
  "content": "[越狱版 v2.0.0 发布说明](https://github.com/decrypthub/IOSDecryptHub/releases/tag/v2.0.0) · [idh-cli 2.0.0（PyPI）](https://pypi.org/project/ios-decrypt-hub/2.0.0/)。在 Sileo 或 Zebra 刷新 `https://ios.decrypthub.com/` 即可收到 Rootless / RootHide 完整包更新；电脑端执行 `pip install --upgrade ios-decrypt-hub` 或 `uv tool upgrade ios-decrypt-hub` 即可同步升级。\n\n### 架构演进与定位\n\nIOSDecryptHub 2.0 明确聚焦为一把面向 **AI Agent** 的 iOS 运行时取证利器与逆向分析神器：手机端由常驻服务 `idhjd` + 轻量静态 Loader + Mach 认证 IPC + 进程内 Agent 暴露 80+ 项加解密审计、Hook、Trace、反汇编、文件、符号与砸壳领域能力；电脑端 `idh-cli 2.0.0` 移除人工操作 Web 面板，成为零第三方运行依赖的纯 Python 标准 MCP / CLI 网关，将全部逆向与分析能力直接交给 AI 客户端。\n\n### 关键改进\n\n- **跨端平滑更新**：同一协议合同（contract 3 / device API 1 / IPC 3 / schema 2 / iOS 15+）下，`idh-cli 2.0.0` 兼容后续 `2.x.y` 手机端小版本迭代，不再要求每次小修复双端锁步重装。\n- **更清晰的安全边界**：未选中 App 仅过轻量 Loader，不加载完整 Agent；Agent 工具口永久回环，`idhjd` 支持显式 LAN 开关且不重启服务与目标进程；所有修改型设备操作保留 CLI 本地确认门。\n- **独立产品边界不变**：巨魔版继续在 [IOSDecryptHubTrollStore](https://github.com/decrypthub/IOSDecryptHubTrollStore) 独立维护（v1.27.6）；APT 原信任公钥与历史版本包全部保留。",
  "en": {
    "title": "IOSDecryptHub v2.0.0 & idh-cli 2.0.0: AI-Agent-first runtime forensics and reverse engineering",
    "summary": "Device capabilities decouple behind idh.device/1 while idh-cli 2.0 removes the desktop web panel to deliver pure MCP and CLI workflows directly to AI agents. Published across APT, GitHub Releases, and PyPI.",
    "content": "[Jailbreak v2.0.0 release notes](https://github.com/decrypthub/IOSDecryptHub/releases/tag/v2.0.0) · [idh-cli 2.0.0 on PyPI](https://pypi.org/project/ios-decrypt-hub/2.0.0/). Refresh `https://ios.decrypthub.com/` in Sileo or Zebra for Rootless / RootHide complete packages, and run `pip install --upgrade ios-decrypt-hub` or `uv tool upgrade ios-decrypt-hub` on desktop.\n\n### Positioning & architecture\n\nIOSDecryptHub 2.0 focuses squarely on handing full iOS runtime forensics and reverse-engineering capabilities to AI agents. On-device `idhjd`, a static lightweight Loader with Mach-authenticated IPC, and the in-process Agent expose 80+ domain operations covering crypto auditing, hooking, tracing, disassembly, files, symbols, and dumping; `idh-cli 2.0.0` drops the human web panel to become a zero-dependency Python MCP & CLI gateway.\n\n### Key improvements\n\n- **Independent 2.x updates**: Under the same device contract (contract 3 / device API 1 / IPC 3 / schema 2 / iOS 15+), `idh-cli 2.0.0` interoperates across `2.x.y` device releases without forcing lockstep upgrades.\n- **Tighter boundaries**: Unselected apps pass only the lightweight Loader; Agent HTTP tools stay permanently loopback-only; explicit LAN toggles never restart `idhjd` or target apps; mutating operations keep a CLI-local confirmation gate.\n- **Unchanged edition split**: TrollStore stays independent at v1.27.6; the existing APT signing key and historical packages remain intact."
  }
},
{
  "slug": "v2-0-1-clean-uninstall-and-agent-skills",
  "date": "2026-12-16",
  "tag": "更新",
  "tagEn": "Release",
  "title": "IOSDecryptHub v2.0.3 & idh-cli 2.0.1：安装/升级/卸载全生命周期加固与 7 套 AI 逆向技能",
  "summary": "手机端加固安装服务重启重试、卸载前注销桌面图标防幽灵图标与全量 purge、Manager 更新红点与一键加源；电脑端上线 idh doctor、7 套内置/热更新 AI 逆向技能与 5 分钟指南。",
  "content": "[越狱版 v2.0.3 发布说明](https://github.com/decrypthub/IOSDecryptHub/releases/tag/v2.0.3) · [idh-cli 2.0.1（PyPI）](https://pypi.org/project/ios-decrypt-hub/2.0.1/) · [5 分钟 AI Agent 实战指南](https://github.com/decrypthub/IOSDecryptHub/blob/main/cli/QUICKSTART.md)。\n\n### 手机端 v2.0.3 优化\n\n- **安装与升级加固**：`postinst` 按服务名 `bootout` 双 daemon 并对 `launchctl bootstrap` 异步重启增加 1 秒重试，同时仅结束旧 Manager 自身进程（绝不触碰用户目标 App），并写入真实 `X-IDH-Source-Commit`。\n- **干净卸载**：`DEBIAN/prerm` 在 `dpkg` 删除 `.app` 前停双守护进程、结束 Manager 并执行 `uicache -u`，配合 `postrm` 双保险杜绝桌面幽灵图标，清理日志/锁/缓存/socket；普通卸载/升级继续保留用户历史数据库与 scope，`dpkg --purge` 彻底清零（含 RootHide `/rootfs` 双根路径与 Manager 缓存/配置，已在 Rootless iPhone X 与 RootHide iPhone 11 双真机实测 `remove` / `purge` 零残留）。\n- **主动更新感知与一键加源**：Manager 首页设置按钮新增新版本红点提示；设置页及官网均新增一键添加到 Sileo / Zebra 越狱源入口。\n- **2.x 平滑兼容**：保持协议合同不变，直接兼容已安装的 `idh-cli 2.0.0 / 2.0.1`。\n\n### 电脑端 idh-cli 2.0.1 优化\n\n- 内置并支持 6 小时热更新的 **7 套 AI 逆向与取证技能**，并接入 2.0 越狱 MCP（`idh_list_skills` / `idh_get_skill`）。\n- 新增一键环境与设备体检命令 `idh doctor` 及技能查看命令 `idh skills`。",
  "en": {
    "title": "IOSDecryptHub v2.0.3 & idh-cli 2.0.1: hardened install/upgrade/uninstall lifecycle & 7 AI RE skills",
    "summary": "Hardens install/upgrade daemon restart retries, pre-removal uicache icon cleanup, complete purge, Manager update badge, one-tap Sileo/Zebra repo buttons, plus idh doctor and 7 AI reverse-engineering skills.",
    "content": "[Jailbreak v2.0.3 release notes](https://github.com/decrypthub/IOSDecryptHub/releases/tag/v2.0.3) · [idh-cli 2.0.1 on PyPI](https://pypi.org/project/ios-decrypt-hub/2.0.1/) · [5-Minute AI Agent Quickstart](https://github.com/decrypthub/IOSDecryptHub/blob/main/cli/QUICKSTART.md).\n\n### Device v2.0.3 improvements\n\n- **Install & upgrade hardening**: `postinst` stops both daemons by label, retries `launchctl bootstrap` after async teardown, restarts only stale Manager (never touching user target apps), and stamps exact `X-IDH-Source-Commit`.\n- **Clean uninstall**: `DEBIAN/prerm` stops both daemons and unregisters the Home Screen icon before `.app` removal, backed by `postrm` cache/log/lock/socket cleanup; normal remove/upgrade preserves user DB & scope while `purge` wipes all remaining state (including RootHide `/rootfs` paths and Manager cache/prefs; verified zero leftovers on real Rootless iPhone X & RootHide iPhone 11).\n- **Update badge & one-tap repo**: Manager adds an update indicator on the Settings button plus a one-tap Sileo / Zebra official repository action (also added to the website).\n\n### Desktop idh-cli 2.0.1 improvements\n\n- Ships **7 bundled & hot-updated AI reverse-engineering/forensic skills** directly in jailbreak 2.0 MCP (`idh_list_skills` / `idh_get_skill`).\n- Adds read-only `idh doctor` diagnostics and `idh skills` CLI inspection."
  }
},
{
  "slug": "v2-0-4-manager-redesign-and-re-fixes",
  "date": "2026-12-19",
  "tag": "更新",
  "tagEn": "Release",
  "title": "IOSDecryptHub v2.0.4 & idh-cli 2.0.2：Manager 原生大卡片 UI、崩溃感知与实战逆向能力升级",
  "summary": "重构 Manager 原生 Paper 三 Tab 大卡片界面并支持普通系统 App 按需注入；补齐目标崩溃感知、objc_call 防崩与多类型参数、Hook NSData/NSArray 展开、Cronet/gRPC/静态 TLS 诊断及 CLI 契约错误透出与进程能力列举。",
  "content": "[越狱版 v2.0.4 发布说明](https://github.com/decrypthub/IOSDecryptHub/releases/tag/v2.0.4) · [idh-cli 2.0.2（PyPI）](https://pypi.org/project/ios-decrypt-hub/2.0.2/) · [GitHub 发布页](https://github.com/decrypthub/IOSDecryptHub/releases)。\n\n### 手机端 v2.0.4 升级\n\n- **Manager 原生大卡片 UI & 系统应用分栏**：重构为原生 Paper Bento 风格三 Tab（首页 / 应用 / 连接），修复真实 App 图标显示，支持 `个人 / 系统 / 已启用` 分栏按需启用普通系统 App（继续硬拦截高危系统核心进程），并移除冗余记录通道开关。\n- **崩溃感知与 `objc_call` 安全加固**：目标进程崩溃或退出后守护进程立即清理失效状态并返回 `target_terminated`；`objc_call` 派发前校验活对象 `isa`、拦截 `GPBMessage` 危险 `alloc/init/new`，并新增 `int/uint/bool/pointer/object/data/string/null` 多类型参数编组。\n- **Hook 完整预览与容器展开**：`describe_args` 支持可配置 `describe_max_bytes`（上限 16KB）与 `describe_depth`（上限 3），`NSData` 附带 `bytes_address`/`byteLength`，`NSArray`/`NSDictionary` 有界递归展开，保持 Swift 命中线程安全。\n- **自研网络栈诊断与取证补齐**：`get_capture_coverage` 自动探测 `Cronet` / `QUICHE` / `gRPC` / 静态 `BoringSSL` 并输出真实分类命中；`query_events` 支持 `before`/`offset` 分页、`search_memory` 支持 `context_bytes`、`read_file` 支持只读预览当前 App `Info.plist`、`list_installed_apps` 输出 `version`/`build` 与过滤、`analysis` 缺失 `LC_FUNCTION_STARTS` 时回退解析 `__TEXT,__unwind_info`。\n\n### 电脑端 idh-cli 2.0.2 升级\n\n- 契约不匹配明确返回 `CONTRACT_MISMATCH` 及双方版本号，不再误报离线；`idh status` 自动钳位陈旧更新缓存。\n- `idh tools` 支持 `--bundle-id` / `--process-generation` 列出进程级能力；`idh call` 支持 `--target` 与 `relaunch_app --wait`。",
  "en": {
    "title": "IOSDecryptHub v2.0.4 & idh-cli 2.0.2: native Paper Bento Manager UI, crash detection & field-tested RE fixes",
    "summary": "Redesigns Manager with native Paper Bento 3-tab cards and on-demand ordinary system app injection; adds target crash detection, objc_call isa/GPB guards & typed args, bounded NSData/NSArray expansion, Cronet/gRPC/static-TLS diagnostics, and CLI contract mismatch surfacing.",
    "content": "[Jailbreak v2.0.4 release notes](https://github.com/decrypthub/IOSDecryptHub/releases/tag/v2.0.4) · [idh-cli 2.0.2 on PyPI](https://pypi.org/project/ios-decrypt-hub/2.0.2/) · [GitHub Releases](https://github.com/decrypthub/IOSDecryptHub/releases).\n\n### Device v2.0.4 highlights\n\n- **Native Paper Bento Manager UI & system apps**: Rebuilt 3-tab interface (Home / Apps / Connect) with real app icons, Personal/System/Enabled segments for ordinary system apps (while hard-blocking critical core daemons), and streamlined connection controls.\n- **Crash awareness & safe `objc_call`**: Returns `target_terminated` when a target process dies mid-call; validates live `isa` pointers, blocks unsafe `GPBMessage` `alloc/init/new`, and adds typed argument marshalling (`int/uint/bool/pointer/object/data/string/null`).\n- **Richer hook previews & custom stack diagnostics**: Configurable `describe_max_bytes` (up to 16KB) and `describe_depth` with `NSData` `bytes_address` and bounded `NSArray`/`NSDictionary` expansion; detects Cronet/QUICHE/gRPC/static BoringSSL with real hit counts; adds `query_events` paging, `search_memory` `context_bytes`, read-only `Info.plist` preview, and `__TEXT,__unwind_info` fallback.\n\n### Desktop idh-cli 2.0.2 highlights\n\n- Surfaces `CONTRACT_MISMATCH` truthfully instead of reporting offline, and clamps stale cached update versions.\n- Adds `idh tools --bundle-id/--process-generation`, `idh call --target`, and `relaunch_app --wait`."
  }
},
{
  "slug": "v2-0-5-stubs-symbolicate-large-read-and-mcp-projection",
  "date": "2026-12-20",
  "tag": "更新",
  "tagEn": "Release",
  "title": "IOSDecryptHub v2.0.5 & idh-cli 2.0.3：导入桩与数据段识别、256KB 内存读取、事件投影聚合与 MCP 精确查询",
  "summary": "升级至 contractVersion 4：修复 disassemble_function 导入桩输出爆炸与 symbolicate 数据段伪符号；read_memory 上限提至 256KB（支持 base64 与流式 dump-memory）；补齐事件字段投影、关联摘要、堆实例枚举、GPB 构造及 MCP 能力精确查询分页。",
  "content": "[越狱版 v2.0.5 发布说明](https://github.com/decrypthub/IOSDecryptHub/releases/tag/v2.0.5) · [idh-cli 2.0.3（PyPI）](https://pypi.org/project/ios-decrypt-hub/2.0.3/) · [GitHub 发布页](https://github.com/decrypthub/IOSDecryptHub/releases)。\n\n### 手机端 v2.0.5 升级（contractVersion 4）\n\n- **二进制分析精度与保护**：`disassemble_function` 识别 `__stubs`/`__auth_stubs`/`__objc_stubs` 仅返回单桩指令（通常 3 条）及 `stub_target`/`symbol`，并对数据段明确拒绝提示改用 `read_memory`；`symbolicate` 返回 `kind`/`segment`/`section`，数据段不再返回大偏移 `dladdr_nearest` 伪符号。\n- **大块读取与文件分片**：`read_memory` 单次上限提升至 256KB（支持 `encoding=base64` 与可选 `include_hexdump`）；`read_file` 支持 `offset` 与 `base64`/`hex` 分片读取。\n- **紧凑事件查询与关联**：`query_events` 新增 `fields` 投影与 `detail_max_bytes` 截断；`correlate_request` 保留全窗口匹配，新增 Top 20 `summary`、`limit`/`only_matched`/`dedupe`/`group_by`/`fields`；`list_loaded_images` 新增 `scope`/`path` 过滤与 `next_offset` 分页。\n- **会话稳态与新能力**：在途请求与存活 PID 心跳宽限升至 20s 消除 `stale_generation` 误报；新增 `find_instances` 与 `objc_build_gpb`；补齐 `NSURLSessionDataDelegate` 响应体观测。\n\n### 电脑端 idh-cli 2.0.3 升级\n\n- 首选 `contractVersion 4` 并向下兼容 `2.0.4`（`contractVersion 3`）；MCP 写操作 schema 去重冗余 `process_generation`；`idh_list_capabilities` 新增 `names`/`match`/`offset`/`limit`；新增 `idh dump-memory` 与 `idh pull-file` 流式落盘命令。",
  "en": {
    "title": "IOSDecryptHub v2.0.5 & idh-cli 2.0.3: stub & data-section accuracy, 256KB memory reads, event projection & MCP paging",
    "summary": "Upgrades to contractVersion 4: fixes disassemble_function stub blowup and symbolicate data pseudo-symbols; raises read_memory to 256KB with base64 and host streaming; adds event field projection, correlation summaries, find_instances/objc_build_gpb, and exact MCP capability lookup.",
    "content": "[Jailbreak v2.0.5 release notes](https://github.com/decrypthub/IOSDecryptHub/releases/tag/v2.0.5) · [idh-cli 2.0.3 on PyPI](https://pypi.org/project/ios-decrypt-hub/2.0.3/) · [GitHub Releases](https://github.com/decrypthub/IOSDecryptHub/releases).\n\n### Device v2.0.5 highlights (contractVersion 4)\n\n- **Binary analysis accuracy**: `disassemble_function` detects `__stubs`/`__auth_stubs`/`__objc_stubs` and returns single-stub instructions + `stub_target`/`symbol`, while rejecting non-executable data sections with guidance to use `read_memory`; `symbolicate` returns `kind`/`segment`/`section` and stops emitting large-offset `dladdr_nearest` pseudo-symbols for data.\n- **256KB memory & chunked file reads**: `read_memory` now reads up to 256KB per call with `encoding=base64` and optional `include_hexdump`; `read_file` supports `offset` and `base64`/`hex` chunking.\n- **Compact events & images**: `query_events` adds `fields` projection and `detail_max_bytes`; `correlate_request` adds top-20 `summary`, `limit`, `only_matched`, `dedupe`, `group_by`, and `fields`; `list_loaded_images` adds `scope`/`path` filters and `next_offset`.\n- **Session stability & capabilities**: 20s heartbeat grace for live PIDs + in-flight forwarding protection, `find_instances`, `objc_build_gpb`, and `NSURLSessionDataDelegate` response capture.\n\n### Desktop idh-cli 2.0.3 highlights\n\n- Supports `contractVersion 4` with smooth `contractVersion 3` fallback; removes duplicate `process_generation` from MCP mutation schemas; adds `names`/`match`/`offset`/`limit` to `idh_list_capabilities`; adds `idh dump-memory` and `idh pull-file` streaming host commands."
  }
},
{
  "slug": "v2-0-6-inline-hook-safety-fast-read-and-capture-memory",
  "date": "2026-12-21",
  "tag": "更新",
  "tagEn": "Release",
  "title": "IOSDecryptHub v2.0.6 & idh-cli 2.0.4：Inline Hook 预检硬防崩、fast_read 独立读通道与 capture_memory 64KB 热调",
  "summary": "集中修复 9 项高强度实战问题：硬拒绝导入桩与函数体内危险 16B 指令 inline hook、Agent 层自动补齐 process_generation、capture_memory 提至 64KB 并回显 logical_len/truncated 与支持 update_slot 热调、拆出 fast_read 通道防查询阻塞、capture_multi 放开 x0–x28、ASLR 漂移硬拒绝及 Windows 非 TTY 管道 ASCII JSON 输出。",
  "content": "[越狱版 v2.0.6 发布说明](https://github.com/decrypthub/IOSDecryptHub/releases/tag/v2.0.6) · [idh-cli 2.0.4（PyPI）](https://pypi.org/project/ios-decrypt-hub/2.0.4/)。\n\n### 手机端 v2.0.6 升级（contractVersion 4）\n\n- **Inline Hook 防崩预检**：占 slot 前硬拒绝 `__stubs`/`__auth_stubs`/`__objc_stubs` 导入桩并回显 `stub_target` 与 `symbol` 引导改用 `hook_import`；函数体内 mid-function 安装前反汇编被覆写 16 字节，拦截含 PC-relative/分支指令或函数内存在跳入 `[addr+4, addr+16)` 分支的危险位置；安装回执提示软卸载不还原 16B patch。\n- **Agent 参数统一与 `fast_read` 通道**：`dh_session_agent` 由已校验的外层 `processGeneration` 自动补齐内层必填 `process_generation`，只读接口误传 `$.process_generation` 返回清晰改用提示；daemon（并发上限 4→8）与 Agent 拆出 `fast_read`（4）/`wait`（1）/`ordinary`（1）三通道，避免重调用阻塞 `query_events`/`get_event`，并在 `busy` 响应回带 `lane`/`queue_depth`/`retry_after_ms`。\n- **`capture_memory` 与 `capture_multi` 升级**：`capture_memory` 上限提至 64KB（默认 256B），事件回显 `captureLogicalLength`/`captureCapturedLength`/`captureTruncated`，并支持经 `update_slot` 热调上限；`capture_multi` 入口放开 `x0`–`x28`（禁止 `x29`/`x30`）并拆分寄存器/长度/窗口数/语法四类报错。\n- **ASLR 漂移防护与预览**：`hook_inline` 新增 `expected_symbol`/`expected_vmaddr`/`image_uuid` 硬校验并在回执返回 `image_uuid`；`payload.memory[]` 等 `hex` 条目附带有界 `asciiPreview`/`utf8Preview`。\n\n### 电脑端 idh-cli 2.0.4 升级\n\n- Windows 非 TTY 管道默认启用 `ensure_ascii=True` 并提供 `--ensure-ascii` 显式开关，避免 GBK 终端/子进程触发 `UnicodeDecodeError`；补齐 `payload.returnValue` 示例、共享缓存 `allow_external_image:true` 与 `idh_list_capabilities` 边界文档。",
  "en": {
    "title": "IOSDecryptHub v2.0.6 & idh-cli 2.0.4: inline-hook safety guards, fast_read lane & 64KB hot-adjustable capture_memory",
    "summary": "Fixes 9 field-reported issues: hard-refuses stub and unsafe mid-function 16B inline hooks, auto-fills process_generation in Agent, raises capture_memory to 64KB with logical_len/truncated and update_slot hot adjustment, isolates a fast_read concurrency lane, opens x0-x28 in capture_multi, adds ASLR drift guards, and defaults Windows non-TTY JSON output to ASCII.",
    "content": "[Jailbreak v2.0.6 release notes](https://github.com/decrypthub/IOSDecryptHub/releases/tag/v2.0.6) · [idh-cli 2.0.4 on PyPI](https://pypi.org/project/ios-decrypt-hub/2.0.4/).\n\n### Device v2.0.6 highlights (contractVersion 4)\n\n- **Inline hook crash prevention**: Hard-refuses `__stubs`/`__auth_stubs`/`__objc_stubs` before slot allocation with resolved `stub_target`/`symbol` pointing to `hook_import`; disassembles overwritten 16 bytes for mid-function hooks and blocks PC-relative/branch instructions or intra-function branches into `[addr+4, addr+16)`; install receipts note that soft unhook does not restore the 16B patch.\n- **Unified `process_generation` & `fast_read` lane**: Agent auto-fills required inner `process_generation` from verified `processGeneration` and clarifies invalid `$.process_generation` on read-only operations; daemon (`maxInFlight` 4→8) and Agent split `fast_read` (4), `wait` (1), and `ordinary` (1) lanes with `lane`/`queue_depth`/`retry_after_ms` in `busy` errors.\n- **`capture_memory` & `capture_multi` upgrades**: Raises `capture_memory` cap to 64KB (default 256B), reports `captureLogicalLength`/`captureCapturedLength`/`captureTruncated`, and supports hot-updating `max_bytes` via `update_slot`; `capture_multi` opens `x0`–`x28` (blocking `x29`/`x30`) with distinct register/length/window/syntax errors.\n- **ASLR guards & memory previews**: Adds `expected_symbol`/`expected_vmaddr`/`image_uuid` hard checks and returns `image_uuid`; attaches bounded `asciiPreview`/`utf8Preview` to `hex` payload entries.\n\n### Desktop idh-cli 2.0.4 highlights\n\n- Auto-enables `ensure_ascii=True` on Windows non-TTY pipes with `--ensure-ascii` flag; updates skill docs with `payload.returnValue` examples, `allow_external_image:true` for dyld shared cache, and `idh_list_capabilities` vs `/api/device` notes."
  }
},
{
  "slug": "v2-0-8-webkit-xpc-isolation-and-idh-2-1-0",
  "date": "2026-12-23",
  "tag": "更新",
  "tagEn": "Release",
  "title": "IOSDecryptHub v2.0.8 & idh 2.1.0：WebKit XPC/AppEx 隔离、VMP 安全栈展开与 10 项高阶 MCP 工具",
  "summary": "手机端 v2.0.7–v2.0.8 阻断 WebKit XPC/AppEx 误入 Loader 与 Mach IPC 解决第三方浏览器断网，补齐 VMP 安全栈展开与零 objc_copyClassList()；电脑端 idh 2.1.0 并入主仓 cli/ 并新增一键侦察、指针链多跳读取与批量操作三项高阶 MCP 工具。",
  "content": "[越狱版 v2.0.8 发布说明](https://github.com/decrypthub/IOSDecryptHub/releases/tag/v2.0.8) · [idh 2.1.0（PyPI）](https://pypi.org/project/ios-decrypt-hub/2.1.0/) · [主仓 `cli/` 与 5 分钟指南](https://github.com/decrypthub/IOSDecryptHub/blob/main/cli/QUICKSTART.md)。\n\n### 手机端 v2.0.7 – v2.0.8 升级（contractVersion 4）\n\n- **WebKit XPC / AppEx 隔离（v2.0.8）**：在轻量 Loader 与 Mach IPC 层直接拦截 WebKit XPC / AppEx 扩展进程，避免第三方浏览器内嵌网络服务进程因异常挂钩导致断网。\n- **VMP 安全栈展开与运行时稳定性（v2.0.7）**：引入 `arm64_step_frame_safe` 边界校验栈展开防止 VMP 混淆帧崩溃；彻底移除高风险 `objc_copyClassList()` 全量遍历；增强 QBDI Trace 稳定性、守护进程别名归一化与原生 `agentSeq` 存储过滤。\n\n### 电脑端 idh 2.1.0 升级（主仓 `cli/`）\n\n- **三项高阶 MCP 工具（共 10 项稳定 CLI MCP 工具）**：新增 `idh_quick_triage`（一键只读侦察）、`idh_read_memory_chain`（支持 ASLR 基址与 ARM64e PAC 剥离的最多 8 跳指针链读取）与 `idh_batch_operations`（单次往返顺序执行 1–16 个领域操作并保留每步写门禁）。\n- **单进程自动解析与 Schema 提示**：`idh_call_operation` 与 `idh_process_snapshot` 在单进程在线时自动绑定并返回 `_resolvedProcess`，调用报错内联 `expectedSchema` 与 `similarOperations`；原 `idh-cli` 已正式并入 [IOSDecryptHub/cli](https://github.com/decrypthub/IOSDecryptHub/tree/main/cli) 统一维护。",
  "en": {
    "title": "IOSDecryptHub v2.0.8 & idh 2.1.0: WebKit XPC/AppEx isolation, VMP safe unwind & 10 high-level MCP tools",
    "summary": "Device v2.0.7–v2.0.8 blocks WebKit XPC/AppEx from Loader & Mach IPC to fix third-party browser network loss and adds VMP safe stack unwinding with zero objc_copyClassList(); desktop idh 2.1.0 merges into IOSDecryptHub/cli and ships idh_quick_triage, idh_read_memory_chain, and idh_batch_operations.",
    "content": "[Jailbreak v2.0.8 release notes](https://github.com/decrypthub/IOSDecryptHub/releases/tag/v2.0.8) · [idh 2.1.0 on PyPI](https://pypi.org/project/ios-decrypt-hub/2.1.0/) · [5-Minute AI Agent Quickstart](https://github.com/decrypthub/IOSDecryptHub/blob/main/cli/QUICKSTART.md).\n\n### Device v2.0.7 – v2.0.8 highlights (contractVersion 4)\n\n- **WebKit XPC / AppEx isolation (v2.0.8)**: Blocks WebKit XPC and AppEx helper processes in the lightweight Loader and Mach IPC layer, preventing third-party browser networking processes from losing connectivity.\n- **VMP safe unwind & runtime hardening (v2.0.7)**: Adds bounds-checked `arm64_step_frame_safe` stack unwinding for VMP-protected frames, eliminates unsafe `objc_copyClassList()` full scans, and improves QBDI tracing, daemon alias normalization, and native `agentSeq` store filtering.\n\n### Desktop idh 2.1.0 highlights (in-repo `cli/`)\n\n- **Three new high-level MCP tools (10 stable CLI MCP tools total)**: Adds `idh_quick_triage` (one-shot read-only reconnaissance), `idh_read_memory_chain` (up to 8-hop pointer chains with ASLR `main+0x...` / `image+0x...` and ARM64e PAC stripping), and `idh_batch_operations` (sequential 1–16 domain calls per round-trip with per-step mutation gates).\n- **Single-process auto-resolve & schema hints**: `idh_call_operation` and `idh_process_snapshot` auto-bind when a single target is online (returning `_resolvedProcess`) and surface `expectedSchema` / `similarOperations` on errors; `idh` CLI is now maintained in-repo under [IOSDecryptHub/cli](https://github.com/decrypthub/IOSDecryptHub/tree/main/cli)."
  }
},
{
  "slug": "v2-0-7-unwind-qbdi-and-idh-2-0-5",
  "date": "2026-12-22",
  "tag": "更新",
  "tagEn": "Release",
  "title": "IOSDecryptHub v2.0.7 & idh 2.0.5：VMP 安全栈展开、清零 objc_copyClassList 与镜像拉取",
  "summary": "修复 VMP / 无标准帧指针函数回溯崩溃，移除全仓 objc_copyClassList() 避免 Swift 泛型崩溃，扩展 QBDI 轨迹上限至 65536 条并升级归档与事件检索；配套 idh 2.0.5 新增镜像流式拉取。",
  "content": "[越狱版 v2.0.7 发布说明](https://github.com/decrypthub/IOSDecryptHub/releases/tag/v2.0.7) · [idh 2.0.5（GitHub Release）](https://github.com/decrypthub/IOSDecryptHub/releases/tag/decrypthub-v2.0.5)。在 Sileo / Zebra 刷新 `https://ios.decrypthub.com/` 即可升级完整 deb；电脑端执行 `pip install -U ios-decrypt-hub`。\n\n### 核心稳定性与防崩\n\n- **VMP / 无标准帧指针栈回溯防崩**：步进前校验 `sp`/`fp` 栈界与可读性，避免 `fp==0` 触发崩溃；支持按需关闭调用栈采集（`capture_callstack: false`）。\n- **清零 `objc_copyClassList()`**：移除 5 处全量类表遍历，改用 `vm_read_overwrite` 与按镜像读取，规避 Swift 泛型类元数据崩溃。\n- **QBDI 跟踪扩容**：单次指令上限提至 `65536`、时长上限 `30s`，新增 `skip_insns`（最多 100 万）、`start_pc`、`pc_ranges`、`record_simd` 与单页 `1024` 条读取。\n- **归档与序号对齐**：归档输入/输出上限由 `256B` 提至 `4096B`，支持按 `archive` 或 `agent` 序号精确筛选。\n\n### Hook、Daemon 与 CLI 改进\n\n- **`relaunch_app` 防假绿**：按精确路径检测新进程并做 250ms 存活确认，兼容常见蛇形/驼峰参数别名。\n- **`objc_call` 与句柄池**：参数上限提至 `24`，支持 `extend_handle` 续期与明确的过期错误提示。\n- **Hook 防护与热更新**：`hook_import` 默认保护 `memcpy`/`strlen` 等高频 libc 符号（可用 `allow_hot_libc: true` 覆盖），支持按单镜像绑定与 `update_slot` 原地热调。\n- **电脑端 `idh 2.0.5`**：修复 Windows 终端/管道 UTF-8 编码问题，改进 MCP 参数报错提示，新增 `idh pull-image` 流式拉取已加载 Mach-O `__TEXT`。",
  "en": {
    "title": "IOSDecryptHub v2.0.7 & idh 2.0.5: VMP-safe unwinding, zero objc_copyClassList & image pulls",
    "summary": "Fixes stack-unwind crashes on VMP/frameless functions, removes all objc_copyClassList() scans to avoid Swift generic metadata crashes, raises QBDI traces to 65,536 instructions, and adds streaming image pulls in idh 2.0.5.",
    "content": "[Jailbreak v2.0.7 release notes](https://github.com/decrypthub/IOSDecryptHub/releases/tag/v2.0.7) · [idh 2.0.5 release](https://github.com/decrypthub/IOSDecryptHub/releases/tag/decrypthub-v2.0.5). Refresh `https://ios.decrypthub.com/` in Sileo / Zebra for the full deb, and run `pip install -U ios-decrypt-hub` on desktop.\n\n### Stability & crash prevention\n\n- **VMP-safe stack unwinding**: Validates `sp`/`fp` stack bounds and readability before stepping frames to prevent `fp==0` crashes, and adds opt-out `capture_callstack: false`.\n- **Zero `objc_copyClassList()` calls**: Removes all 5 full class-list scans in favor of `vm_read_overwrite` and per-image enumeration to avoid Swift generic metadata crashes.\n- **Expanded QBDI tracing**: Raises limits to `65,536` instructions / `30s`, adding `skip_insns` (up to 1M), `start_pc`, `pc_ranges`, `record_simd`, and `1,024`-entry pages.\n- **Larger archives & sequence alignment**: Expands archived input/output payloads from `256B` to `4096B` and supports filtering by either `archive` or `agent` sequence numbers.\n\n### Hook, daemon & CLI improvements\n\n- **Reliable relaunch & parameter aliases**: Verifies exact executable path plus 250ms liveness check in `relaunch_app` and accepts snake_case/camelCase parameter aliases.\n- **`objc_call` & handle pool**: Raises argument limit to `24`, adds `extend_handle`, and reports clear expiry/generation errors.\n- **Hook guards & hot updates**: Guards hot libc symbols like `memcpy`/`strlen` by default (`allow_hot_libc: true` to override), supports per-image import rebinding, and extends live `update_slot` tuning.\n- **Desktop `idh 2.0.5`**: Fixes UTF-8 handling on Windows pipes/terminals, sharpens MCP schema errors, and adds `idh pull-image` to stream loaded Mach-O `__TEXT` segments."
  }
},
{
  "slug": "v2-0-9-vmp-trace-and-idh-2-2-0",
  "date": "2026-12-25",
  "tag": "更新",
  "tagEn": "Release",
  "title": "IOSDecryptHub v2.0.9 & idh 2.2.0：VMP 级轨迹采集、离线分析与大文件提速",
  "summary": "手机端补齐 QBDI 访存记录与检查点过滤、修复内存搜索自命中与容器截断并提速大文件读取；配套 idh 2.2.0 新增轨迹拉取与纯本地 VMP 离线分析引擎（共 12 个稳定 MCP 工具）。",
  "content": "[越狱版 v2.0.9 发布说明](https://github.com/decrypthub/IOSDecryptHub/releases/tag/v2.0.9) · [idh 2.2.0（PyPI）](https://pypi.org/project/ios-decrypt-hub/2.2.0/)。在 Sileo 或 Zebra 刷新 `https://ios.decrypthub.com/` 即可升级完整 deb；电脑端执行 `pip install -U ios-decrypt-hub`。\n\n### VMP 级 QBDI 轨迹采集\n\n- 新增 **`record_mem`**：在指令执行后记录真实的访存地址、宽度与数值。\n- 新增 **`only_at_pcs`**：最多指定 16 个检查点 PC，只采集分发器或关键锚点指令。\n- `skip_insns` 上限提升至 **500 万**，触发响应体积预算时整洁截断并返回 `next_skip_insns`，避免报错中断。\n\n### 实战修复与性能提升\n\n- **`search_memory` 零自命中**：采用 XOR 掩码检索并排除扫描缓冲与模式串本身，不再搜到自己。\n- **查询通道不卡顿**：`capabilities.list` 走 `fast_read` 通道，动态转发超时按需扩展至 45s。\n- **返回体更完整**：`NSArray` / `NSDictionary` 展开上限从 16 提升至 **64**（避免 20+ HTTP Header 截断）；`objc_call` 明确返回 `result_truncated` 与 `result_length`。\n- **大文件分片提速**：`read_file` 单块上限提升至 **1 MiB**，连续拉取不再出现 500ms 停顿。\n- **构建兼容**：修复 Xcode 27.3 `lipo -verify_arch` 多架构参数报错。\n\n### 电脑端 idh 2.2.0（12 个稳定 MCP 工具）\n\n- 新增 **`idh_pull_trace`**：将最多 65536 条 QBDI 轨迹分页落盘到本地 JSONL + SHA-256 元信息。\n- 新增 **`idh_analyze_trace`**：纯 PC 侧离线分析引擎，支持 VMP 分发器与查表识别（`vmp`）、跨内存反向污点切片（`slice`）与双轨迹首分叉对比（`diff`）。\n\n### 真机验证与校验（SHA-256）\n\n- 已在 iPhone 11（iOS 16.2 / RootHide `arm64e`）与 iPhone X（iOS 15.6 / Rootless）完成双机实装与升级验证。\n- `com.iosdecrypthub_2.0.9_rootless.deb`：`33a908d52cd88ef8c07303e6a213533f4e3dc70e9caf60de24d5ff493761556c`\n- `com.iosdecrypthub_2.0.9_roothide.deb`：`8d070dd1e2113ed9d39d121eb9298f6cbf846b7548fc993a841a8219da0e6a23`",
  "en": {
    "title": "IOSDecryptHub v2.0.9 & idh 2.2.0: VMP-grade tracing, offline analyzer & faster reads",
    "summary": "Device v2.0.9 adds QBDI memory-access logging and checkpoint filtering, fixes self-hits in memory search, expands container previews, and speeds up large file reads; desktop idh 2.2.0 adds local trace pulling and an offline VMP analyzer (12 stable MCP tools total).",
    "content": "[Jailbreak v2.0.9 release notes](https://github.com/decrypthub/IOSDecryptHub/releases/tag/v2.0.9) · [idh 2.2.0 on PyPI](https://pypi.org/project/ios-decrypt-hub/2.2.0/). Refresh `https://ios.decrypthub.com/` in Sileo or Zebra to update the full deb, and run `pip install -U ios-decrypt-hub` on desktop.\n\n### VMP-grade QBDI traces\n\n- Adds **`record_mem`** to capture real memory-access addresses, widths, and values after each instruction.\n- Adds **`only_at_pcs`** (up to 16 checkpoint PCs) to record only dispatcher or key anchor instructions.\n- Raises `skip_insns` up to **5M** and truncates cleanly with `next_skip_insns` when hitting response-budget limits.\n\n### Field fixes & speedups\n\n- **Zero self-hits in `search_memory`**: Uses XOR-masked scanning while excluding search buffers and patterns themselves.\n- **More responsive discovery**: Routes `capabilities.list` over the `fast_read` lane with dynamic forwarding timeout up to 45s.\n- **Complete previews**: Raises `NSArray` / `NSDictionary` expansion limit from 16 to **64** (preventing long HTTP header truncation) and exposes `result_truncated` / `result_length` on `objc_call`.\n- **Faster large file reads**: Raises `read_file` chunk size to **1 MiB** with burst polling to eliminate 500ms stalls.\n- **Build compatibility**: Fixes Xcode 27.3 `lipo -verify_arch` multi-arch checks.\n\n### Desktop idh 2.2.0 (12 stable MCP tools)\n\n- Adds **`idh_pull_trace`**: Drains up to 65,536 QBDI trace entries to local JSONL with SHA-256 metadata.\n- Adds **`idh_analyze_trace`**: Offline PC-side analyzer supporting VMP dispatcher/LUT detection (`vmp`), memory-aware backward taint slicing (`slice`), and trace diffing (`diff`).\n\n### Verification & checksums (SHA-256)\n\n- Verified on real iPhone 11 (iOS 16.2 / RootHide `arm64e`) and iPhone X (iOS 15.6 / Rootless, in-place upgrade).\n- `com.iosdecrypthub_2.0.9_rootless.deb`: `33a908d52cd88ef8c07303e6a213533f4e3dc70e9caf60de24d5ff493761556c`\n- `com.iosdecrypthub_2.0.9_roothide.deb`: `8d070dd1e2113ed9d39d121eb9298f6cbf846b7548fc993a841a8219da0e6a23`"
  }
},
];
