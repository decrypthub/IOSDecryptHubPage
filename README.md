# IOSDecryptHubPage

**中文** | [English](README.en.md)

[![Telegram](https://img.shields.io/badge/Telegram-%40decrypthubteam-26A5E4?logo=telegram&logoColor=white)](https://t.me/decrypthubteam)
![License](https://img.shields.io/badge/license-MIT-blue)

[ios.decrypthub.com](https://ios.decrypthub.com/) 的官网源码与签名 APT 源（Cloudflare Workers Static Assets + Vite）。

## 当前发布

- **越狱版**：`v2.0.9`（Rootless `arm64` / RootHide `arm64e` 完整 `.deb`，APT 源 `https://ios.decrypthub.com/`）
- **电脑端 CLI**：[`ios-decrypt-hub 2.2.0`](https://pypi.org/project/ios-decrypt-hub/)（12 个稳定 MCP 工具，覆盖 95 项设备/进程能力，内置 7 套分析技能）

## 页面结构

- `/`：产品入口、`idh` 安装命令、越狱源一键添加与 `.deb` 下载
- `/docs.html`：安装连接、使用流程、12 个 MCP 工具示例与边界说明
- `/news.html`：版本更新与研究笔记（数据源 `src/news-data.js`）

## 本地开发与维护

```bash
npm install
npm run dev              # 本地开发
npm run build            # 生产构建（输出到 dist/）
npm run preview:workers  # 本地预览 Cloudflare Workers Static Assets
```

发版更新 `.deb` 与 APT 索引时，同步更新 `src/data.js` 的 `JAILBREAK_RELEASE`，在原签名环境执行 `scripts/update_repo.sh`，保留既有公钥与历史包。不要手动改动 `public/Packages*`、`public/Release*`、`public/InRelease` 或 `public/key.gpg*`。

## 相关项目

- [DecryptHub 官网](https://decrypthub.com/) · [IOSDecryptHub](https://github.com/decrypthub/IOSDecryptHub) · [AndroidDecryptHub](https://github.com/decrypthub/AndroidDecryptHub) · [WebDecryptHub](https://github.com/decrypthub/WebDecryptHub)

## 协议

[MIT](./LICENSE)
