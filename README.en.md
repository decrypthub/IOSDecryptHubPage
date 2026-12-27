# IOSDecryptHubPage

[中文](README.md) | **English**

[![Telegram](https://img.shields.io/badge/Telegram-%40decrypthubteam-26A5E4?logo=telegram&logoColor=white)](https://t.me/decrypthubteam)
![License](https://img.shields.io/badge/license-MIT-blue)

Source for [ios.decrypthub.com](https://ios.decrypthub.com/) and its signed APT repository (Vite + Cloudflare Workers Static Assets).

## Current release

- **Jailbreak package**: `v2.0.9` (Rootless `arm64` / RootHide `arm64e` complete `.deb`, APT repo `https://ios.decrypthub.com/`)
- **Desktop CLI**: [`ios-decrypt-hub 2.2.0`](https://pypi.org/project/ios-decrypt-hub/) (12 stable MCP tools, 95 live capabilities, 7 built-in analysis skills)

## Pages

- `/`: Product overview, `idh` install command, one-tap APT repo links, `.deb` downloads, and open-source repositories
- `/docs.html`: Setup guide, workflow, 12 MCP tool examples, and limits
- `/news.html`: Release notes and technical write-ups (source in `src/news-data.js`)

## Development & maintenance

```bash
npm install
npm run dev              # local dev server
npm run build            # production build -> dist/
npm run preview:workers  # preview Cloudflare Workers Static Assets locally
npx wrangler deploy      # deploy to ios.decrypthub.com
```

When publishing a new `.deb`, update `JAILBREAK_RELEASE` in `src/data.js` and run `scripts/update_repo.sh` on the signing machine while keeping existing keys and historical packages. Do not hand-edit `public/Packages*`, `public/Release*`, `public/InRelease`, or `public/key.gpg*`.

## Related projects

- [DecryptHub](https://decrypthub.com/) · [IOSDecryptHub](https://github.com/decrypthub/IOSDecryptHub) · [AndroidDecryptHub](https://github.com/decrypthub/AndroidDecryptHub) · [WebDecryptHub](https://github.com/decrypthub/WebDecryptHub) · [reverse-engineering-cases](https://github.com/taisuii/reverse-engineering-cases)

## License

[MIT](./LICENSE)
