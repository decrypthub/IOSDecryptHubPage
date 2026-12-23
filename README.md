# IOSDecryptHub · 官网与签名 APT 源

[IOSDecryptHub](https://ios.decrypthub.com/) 的官方网站与签名越狱 APT 软件源——面向 **AI Agent** 的 iOS 运行时取证与逆向分析平台，隶属 [DecryptHub](https://decrypthub.com/) 生态。

本站采用 Paper SVG 2.0 极简纸折视觉系统（与 `decrypthub.com` 对齐），基于 Vite 5 + 原生 ES 模块与手写 CSS 构建，无 Three.js 或重型 UI 框架依赖，同时通过 Cloudflare Workers Static Assets 托管官网页面、签名 APT 索引与安装包分发。

## 当前版本（2026-12-23）

| 组件 | 当前版本 | 入口 |
|---|---|---|
| **IOSDecryptHub 越狱版**（Rootless / RootHide 完整 `.deb`） | **v2.0.8**（`contractVersion: 4`） | [GitHub Release](https://github.com/decrypthub/IOSDecryptHub/releases/tag/v2.0.8) · APT `https://ios.decrypthub.com/` |
| **idh 电脑端 CLI & MCP 网关**（`ios-decrypt-hub`） | **v2.1.0**（10 项稳定 MCP 工具 + 7 套逆向 Skill） | [PyPI](https://pypi.org/project/ios-decrypt-hub/2.1.0/) · [`IOSDecryptHub/cli`](https://github.com/decrypthub/IOSDecryptHub/tree/main/cli) |
| **IOSDecryptHub 巨魔版**（独立维护单文件 dylib） | **v1.27.6** | [IOSDecryptHubTrollStore](https://github.com/decrypthub/IOSDecryptHubTrollStore/releases/tag/v1.27.6) |

## 页面结构

- **首页 `/`**：Paper SVG 2.0 纸折几何主视觉、`idh 2.0` MCP 网关一键安装命令、越狱版 `v2.0.8`（Sileo / Zebra 一键加源 + Rootless / RootHide `.deb` 下载）、文档与能力入口、巨魔版 `v1.27.6` 单文件 dylib 下载。
- **文档 `/docs.html`**：2.0 Agent-First 上手流程、越狱插件源与 TrollStore 安装说明、`idh 2.0` 网关与 5 分钟指南链接、分析流程、MCP 能力调用示例（实时能力以设备 `get_capabilities` 与 `idh tools --bundle-id` 为准）与运行边界。
- **研究与动态 `/news.html`**：版本发布说明与深度技术文章（Markdown 渲染 + Hash 路由），数据源位于 `src/news-data.js`，发布新文章时在数组末尾追加一条即可按日期倒序置顶展示。

## 语言与主题

- 全站支持 **中文 / English** 双语切换（默认中文，持久化在 `localStorage` 的 `idh-lang`），字典位于 `src/i18n.js`。
- 支持亮色 / 深色主题切换（持久化在 `idh-theme`），首屏内联脚本防闪烁。

## 本地开发与构建

```bash
npm install
npm run dev              # 本地 Vite 开发服务器
npm run build            # 生产构建，产物输出到 dist/
npm run preview:workers  # 本地预览 Cloudflare Workers Static Assets
```

## 托管与部署（Cloudflare Workers）

本站为 Vite 多页静态站，托管于 Cloudflare Workers Static Assets（Worker 名称见 `wrangler.jsonc`：`iosdecrypthubpage`，绑定自定义域名 `ios.decrypthub.com`）。

| 项 | 值 |
|---|---|
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |
| Root directory | `/` |
| Production branch | `main` |

## 产物与 APT 源维护

- **越狱版完整 `.deb`**：下载元数据集中维护在 `src/data.js` 的 `JAILBREAK_RELEASE`。发布新版本时将验收通过的 Rootless / RootHide `.deb` 放入 `public/debs/`，在具备原签名环境的 Mac 执行 `scripts/update_repo.sh` 更新并签名 APT 索引（保留历史包、包 ID 与既有 `public/key.gpg.bin` 签名公钥）。部署后需核验 `/Packages`、`/InRelease`、`/Release.gpg` 及对应 `.deb` 的哈希与签名。
- **巨魔版 dylib**：元数据位于 `src/data.js` 的 `DYLIB_DOWNLOAD`，可通过 `./scripts/sync_dylib.sh` 从 `IOSDecryptHubTrollStore` 同步到 `public/dylibs/` 并刷新 SHA-256。

## 技术栈

- Vite 5
- 原生 ES 模块 + Paper SVG 2.0 手写样式（无 UI 框架、无 3D 依赖）
- Cloudflare Workers Static Assets（Wrangler）

## DecryptHub 生态

- [DecryptHub 社区官网](https://decrypthub.com/) · [GitHub 组织](https://github.com/decrypthub)
- [IOSDecryptHub（越狱版主仓与 `cli/` 网关）](https://github.com/decrypthub/IOSDecryptHub) · [官网与 APT 源](https://ios.decrypthub.com/)
- [IOSDecryptHubTrollStore（巨魔版）](https://github.com/decrypthub/IOSDecryptHubTrollStore)
- [AndroidDecryptHub（ADH）](https://github.com/decrypthub/AndroidDecryptHub)
- [WebDecryptHub（WDH）](https://github.com/decrypthub/WebDecryptHub)

## 协议

[MIT](./LICENSE)
