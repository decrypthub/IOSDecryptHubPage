# IOSDecryptHub · 官网

IOSDecryptHub 的官方网站——一个基于 fishhook 的
iOS App 运行时加解密审计平台。本站为交互式作品级站点，Vite + Three.js 构建。

代码在 decrypthub 组织公开维护：

- [巨魔版 IOSDecryptHubTrollStore](https://github.com/decrypthub/IOSDecryptHubTrollStore)
- [越狱版 IOSDecryptHub](https://github.com/decrypthub/IOSDecryptHub)
- [官网 IOSDecryptHubPage](https://github.com/decrypthub/IOSDecryptHubPage)

[IOSDecryptHub](https://github.com/decrypthub/IOSDecryptHub) 继续作为越狱版正式主仓，保留既有源码、Star、Issues 和 Release，并承接原 IOSDecryptHubJB 的开发与 v1.27.6 完整包。巨魔版由 IOSDecryptHubTrollStore 独立发布。全站页脚与安装文档分别指向两个版本的源码和下载。本站继续使用原域名、包 ID 与源签名公钥分发下载和完整包更新。

## 页面结构

- **首页 `/`**：3D 主视觉（Three.js 解密核心 + 扫描环）、直接下载 DYLIB、实时面板复刻。
- **文档 `/docs.html`**：安装与注入（TrollFools / 越狱插件源 / idh 网关）、能力全景、算法覆盖矩阵、MCP 基础工具示例（以设备 tools/list 为准）。
- **动态 `/news.html`**：技术文章（markdown 渲染 + hash 路由），文章数据在 `src/news-data.js`，发布新文章时在数组末尾追加一条。

## 语言切换

全站支持中文 / English 切换，默认中文：

- 导航栏右侧按钮切换，选择存入 `localStorage`（`idh-lang`）持久化。
- 静态文案用 `data-i18n` 属性标注，字典在 `src/i18n.js`。
- JS 渲染的数据（能力 / 算法 / MCP 工具）各自携带 `en` 字段，切换时自动重渲染。
- 技术文章正文以中文撰写（发布时补充），列表与界面文案双语。

## 呈现内容

- **3D 主视觉**：Three.js 解密核心（wireframe 二十面体 + 粒子场 + 扫描环），鼠标视差。
- **首页直接下载 DYLIB**：TrollStore 注入器选目标 App 即可注入。
- **实时捕获流**：模拟 App 调用加密 API 的结构化事件流 + master-detail 详情。
- **交互式 Web 面板复刻**：加解密 / 文件 / 系统 / 符号 / Dump 五 tab 可切换。
- **算法覆盖矩阵**：摘要 / HMAC / 对称 / OpenSSL EVP / 非对称 / KDF（文档页）。
- **砸壳流水线**：FairPlay 内存脱壳四步可视化（文档页）。
- **MCP · Capstone 工具集**：36 个工具（11 个反汇编 / xref + 取证 / 沙盒 / 控制）的 JSON-RPC 交互演示（文档页）。
- **fail-loud 健康监控**。

## 本地开发

```bash
npm install
npm run dev
```

## 构建

```bash
npm run build   # 产物在 dist/
```

## 托管（Cloudflare Workers Builds）

本站是 Vite 多页静态站，用 Workers Static Assets 托管。Cloudflare 连接本仓库后，推送 `main` 即自动构建部署。本仓已迁入 `decrypthub/IOSDecryptHubPage` 并设为公开。

Dashboard 构建配置应对齐：

| 项 | 值 |
|---|---|
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |
| Root directory | `/`（本仓库根目录） |
| Production branch | `main` |

`wrangler.jsonc` 里的 `name` 必须和 Dashboard 里的 Worker 名称一致（2026-10-26 实测为 `iosdecrypthubpage`，已绑定 `ios.decrypthub.com`）。以现有域名绑定的 Worker 为准，不另建同名近似站点。

Cloudflare 的 GitHub 集成应关联组织内的 `decrypthub/IOSDecryptHubPage` 仓库。2026-10-26 已通过 Wrangler 手动部署验证；组织迁移后的自动构建触发尚未验证。

自定义域名：Worker → Settings → Domains & Routes → Add → Custom Domain，填 `ios.decrypthub.com`（域名必须已经接入 Cloudflare）。

本地预览 Workers 运行时：

```bash
npm run preview:workers
```

## 发布

新版本发布时，先同步 dylib 到官网静态目录并更新首页下载元数据：

```bash
./scripts/sync_dylib.sh                 # 自动选择 ../IOSDecryptHubTrollStore 下最新的版本
./scripts/sync_dylib.sh ../IOSDecryptHubTrollStore/decrypt_helper-<version>.dylib
```

脚本会把 dylib 复制到 `public/dylibs/`，并刷新 `src/data.js` 里的版本、大小与 SHA-256。
之后推送 `main`，Cloudflare Workers Builds 会执行 `npm run build` 再 `npx wrangler deploy`。

## 技术栈

- Vite 5
- Three.js（Hero 3D 场景）
- 原生 JS 模块 + 手写设计系统 CSS，无 UI 框架依赖

## 在线地址

https://ios.decrypthub.com/

## 协议

[MIT](./LICENSE)

## v1.27.6 维护更新

- 首页 dylib 来自 IOSDecryptHubTrollStore 的 trollstore 构建；越狱源完整 deb 由 IOSDecryptHub 主仓维护（v1.27.6 原发布于 IOSDecryptHubJB，迁移后内容不变）。
- 原域名、包 ID、源公钥保持兼容，保留 v1.27.5；索引生成必须成功签名并通过既有公钥验证。
- 越狱 Manager 查询 APT 候选版本并打开包管理器更新完整包，不再独立覆盖引擎。
- 此为 2026-10-26 的历史快照；当前越狱版的 Inline Hook、Trace 和关联能力见下方 1.28.50 正式发布。

如需通过已登录的 Wrangler 手动部署到同一个官网 Worker：

```bash
npm run build
npx wrangler deploy
```

部署后核验 `/Packages`、`/InRelease`、两类完整 deb 和首页 dylib；不能仅凭推送成功判定源已上线。

2026-10-26 上线核验：官网 v1.27.6 已部署到现有 `iosdecrypthubpage`，`ios.decrypthub.com` 的首页、dylib、rootless / RootHide deb 与发布产物逐字节一致；线上 Packages / 压缩索引 / Release 哈希正确，InRelease 和 Release.gpg 均通过既有源公钥验证。保留 v1.27.5 及原有信任公钥。

## v1.28.50 越狱版正式发布（2026-11-18）

- [GitHub Release](https://github.com/decrypthub/IOSDecryptHub/releases/tag/v1.28.50) 发布已通过双机实测的最终 v52 Rootless / RootHide 完整 deb 与 SHA256SUMS，源码为 `7398355ccd32c01b1b0e9d46755e34ab72099b59`。
- 官网首页、安装文档、动态、Sileo / HTML 包详情同步 1.28.50。越狱版下载元数据集中在 `src/data.js` 的 `JAILBREAK_RELEASE`，巨魔版 `DYLIB_DOWNLOAD` 继续指向独立的 1.27.6。
- APT 保留历史包、包 ID 和原公钥；先部署并验证新 deb，再部署签名索引。`InRelease` 和 `Release.gpg` 必须均通过 `public/key.gpg.bin` 验证。APT 文本索引及签名文件在 Git 中保留原始字节，避免自动换行破坏哈希。
- 发布新 deb 时复制已验收的原包到 `public/debs/`，在具备原签名环境的 Mac 运行 `scripts/update_repo.sh`，核对架构、完整组件及哈希；不要以裸引擎替换整包。
- 原仓 `releases/latest` 保留旧单引擎更新器兼容入口；官网明确链接此正式版本，越狱 Manager 按 APT 架构候选版本更新。
- 推送后需核对既有 Worker 的部署结果；本次使用已登录 Wrangler 手动部署同一 Worker，并核验公网包、索引、签名及中英文页面。

## v1.28.52 越狱版正式发布（2026-11-20）

- Rootless 和 RootHide 使用现有签名 APT 源与双机验收的完整 deb。
- Manager 保存设备会话摘要，支持结束确认与退出后读取。使用 idh-cli 0.8.0 可读取已授权会话。[GitHub Release](https://github.com/decrypthub/IOSDecryptHub/releases/tag/v1.28.52)

## v2.0.0 越狱版与 idh-cli 2.0.0 正式发布（2026-12-16）

- [GitHub Release](https://github.com/decrypthub/IOSDecryptHub/releases/tag/v2.0.0) 与签名 APT 源同步发布 Rootless / RootHide 2.0.0 完整 deb（保留原信任公钥、包 ID 与历史版本包；`releases/latest` 继续保留给旧单引擎更新器兼容）。
- 配套电脑端 `ios-decrypt-hub 2.0.0` 同步发布至 [PyPI](https://pypi.org/project/ios-decrypt-hub/2.0.0/) 与 [GitHub Release](https://github.com/decrypthub/idh-cli/releases/tag/decrypthub-v2.0.0)，聚焦面向 AI Agent 的标准 MCP 与 CLI 网关。
- 巨魔版继续独立维护于 `IOSDecryptHubTrollStore` v1.27.6。

## v2.0.3 越狱版与 idh-cli 2.0.1 优化发布（2026-12-16）

- 手机端 [v2.0.3](https://github.com/decrypthub/IOSDecryptHub/releases/tag/v2.0.3) 加固安装/升级/卸载全生命周期（`postinst` 双服务重启重试与旧 Manager 清理、`prerm` 删 `.app` 前 `uicache -u`、`postrm` 全量日志/锁/缓存清理与 `purge` 全清、正确写入 `X-IDH-Source-Commit`），保留 Manager 更新红点与一键加源；官网首页与文档页同步 Sileo / Zebra 一键加源按钮。
- 电脑端 `ios-decrypt-hub 2.0.1` 同步发布 [PyPI](https://pypi.org/project/ios-decrypt-hub/2.0.1/) 与 [GitHub Release](https://github.com/decrypthub/idh-cli/releases/tag/decrypthub-v2.0.1)，新增 `idh doctor`、7 套内置/热更新 AI 逆向技能与 5 分钟指南。

## v2.0.6 越狱版与 idh-cli 2.0.4 稳定性与安全预检发布（2026-12-21）

- 手机端 [v2.0.6](https://github.com/decrypthub/IOSDecryptHub/releases/tag/v2.0.6)（`contractVersion: 4`）新增导入桩与函数体内危险 16B 指令 inline hook 硬拒绝、Agent 自动补齐 `process_generation`、`capture_memory` 64KB 上限与 `logical_len`/`truncated` 回显及 `update_slot` 热调、`fast_read` 独立读通道（并发 4）、`capture_multi` 放开 `x0`–`x28`、ASLR 漂移硬校验及 `payload.memory[]` 有界 ASCII/UTF-8 预览。
- 电脑端 `ios-decrypt-hub 2.0.4` 同步发布 [PyPI](https://pypi.org/project/ios-decrypt-hub/2.0.4/)（桌面组件包随主仓 `v2.0.6` Release 一并交付），修复 Windows 非 TTY 管道 JSON 中文编码异常并补齐技能/schema 说明。

## v2.0.5 越狱版与 idh-cli 2.0.3 能力与体验收口发布（2026-12-20）

- 手机端 [v2.0.5](https://github.com/decrypthub/IOSDecryptHub/releases/tag/v2.0.5)（`contractVersion: 4`）补齐导入桩单桩反汇编与数据段识别、`read_memory` 256KB + `base64`、`read_file` 分片、`query_events` 字段投影、`correlate_request` 聚合摘要、`list_loaded_images` `scope`/`path` 过滤、`find_instances`、`objc_build_gpb`、`NSURLSessionDataDelegate` 响应观测及 20s 心跳宽限。
- 电脑端 `ios-decrypt-hub 2.0.3` 同步发布 [PyPI](https://pypi.org/project/ios-decrypt-hub/2.0.3/) 与 [GitHub Release](https://github.com/decrypthub/idh-cli/releases/tag/decrypthub-v2.0.3)，支持 `contractVersion 4` 兼容、MCP 能力精确查询分页、去重 `process_generation` 及 `idh dump-memory`/`idh pull-file` 流式落盘。

## v2.0.4 越狱版与 idh-cli 2.0.2 实战能力升级发布（2026-12-19）

- 手机端 [v2.0.4](https://github.com/decrypthub/IOSDecryptHub/releases/tag/v2.0.4) 重构 Manager 原生大卡片三 Tab 界面并支持普通系统 App 按需注入，新增目标崩溃感知（`target_terminated`）、`objc_call` isa/GPB 防护与多类型参数编组、Hook `NSData`/`NSArray`/`NSDictionary` 展开、Cronet/gRPC/静态 TLS 诊断、`query_events` 分页、`search_memory` 上下文、`Info.plist` 只读预览与 `__TEXT,__unwind_info` 函数起点兜底。
- 电脑端 `ios-decrypt-hub 2.0.2` 同步发布 [PyPI](https://pypi.org/project/ios-decrypt-hub/2.0.2/) 与 [GitHub Release](https://github.com/decrypthub/idh-cli/releases/tag/decrypthub-v2.0.2)，透出真实 `CONTRACT_MISMATCH`、支持 `idh tools --bundle-id`、`idh call --target`、`relaunch_app --wait` 并修复状态缓存旧版本显示。
