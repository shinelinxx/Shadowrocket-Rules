> 如需Clash版本 → [请点击此处](https://github.com/LingJingMaster/Clash-Rules)

---

# 小火箭 Shadowrocket Config

一份开箱即用的 小火箭 Shadowrocket 规则配置
- 支持前沿的苹果智能（Apple Intelligence）
- 在新规下的香港券商访问
- 导入后添加自己的节点或订阅即可使用

可选模块：[Siri 大模型（千问扩展）](Siri-LLM/README.md)，单独安装。

## 快速开始

1. 复制配置文件的 Raw 链接：
   `https://raw.githubusercontent.com/shinelinxx/Shadowrocket-Rules/refs/heads/main/Shadowrocket.conf`
2. 打开 Shadowrocket → 配置 → 右上角 `+` → 粘贴链接 → 下载
3. 点击已下载的配置，设为使用中（✔️）
4. 首页添加你自己的节点或订阅
5. 连通性测试，选择可用节点连接

或者扫描二维码

<img width="200" height="200" alt="ctool-2026-02-26-17-13-16" src="https://github.com/user-attachments/assets/22f1b4f7-3265-493c-9e5a-2b662924ed2f" />

## 分流规则

| 优先级 | 服务 | 默认策略 |
|--------|------|----------|
| 1 | 🧱 DNS 防泄露（HTTPDNS） | REJECT |
| 2 | 🏠 自有基础设施直连（Paseo / VPS / FRP）& Amazon 直连 | DIRECT |
| 3 | 📧 邮件服务（IMAP / POP3 / SMTP） | PROXY，可切换 DIRECT 或地区节点 |
| 4 | 🏡 美国家宽（美卡银行 / Wi-Fi Calling / 支付风控 / Telegram Web） | 家宽节点，可切美国节点 |
| 5 | Antigravity、Gemini、AI Studio 与 Google 登录 | 美国节点 |
| 6 | 🤖 AI 服务（ChatGPT、Claude、Grok、Cursor、苹果智能等） | 美国节点 |
| 7 | Google Drive、Photos 和 Chrome 下载域名 | 香港200M |
| 8 | 📹 油管视频（含 YouTube 翻译 API） | 香港200M |
| 9 | 🔍 谷歌服务 | 香港200M，可手动切美国或日本节点 |
| 10 | 🇺🇸 美国服务（BFMR / BuyingGroup / 美区信用税务券商 / 自有代理域名） | 美国节点 |
| 11 | 🔒 哔哩哔哩 | DIRECT |
| 12 | 🏠 私有网络 / 局域网 | DIRECT |
| 13 | 📲 电报消息 | 节点选择 |
| 14 | 🐙 GitHub 主站、API、静态资源、Raw、Pages 和 GitHub App | 普通香港02，可手动切换香港200M |
| 14a | 🐱 其他代码托管（含 GitLab、Atlassian） | 节点选择 |
| 15 | Ⓜ️ 微软服务 | 节点选择 |
| 16 | 🏦 汇丰香港（含 Reward+） | DIRECT |
| 17 | 🏦 其他香港银行 | DIRECT |
| 18 | 📈 券商服务（富途 / moomoo / 长桥 / 老虎 / 雪盈 / 盈透） | 香港节点 |
| 19 | 🍎 苹果推送 | 节点选择 |
| 20 | 🍏 苹果服务 | DIRECT |
| 21 | 🔒 国内服务 | DIRECT |
| 22 | 🌍 非中国（境外流量） | 香港200M |
| 23 | GEOIP CN | DIRECT |
| 24 | 🐟 漏网之鱼（兜底） | 香港200M |

GitHub 专用策略匹配普通节点 `🇭🇰 香港02`，只接受标准名称或附带 1 倍标记的名称。若节点名称不匹配或线路不可用，可在「🐙 GitHub」手动选择「🇭🇰 香港200M」。`githubcopilot.com` 继续由 AI 规则处理。

Paseo Relay 单独将 `relay.paseo.sh` 分到普通香港02，订阅中需有名称如 `🇭🇰 香港02` 的节点。`paseo.shinelin.net` 走直连。

香港200M 策略需要订阅中有名称能匹配香港和 200M 的节点，例如 `香港200M · 广州中转`。


## 默认策略

| 服务 | 默认策略 | 可选策略 |
|------|----------|----------|
| 🚀 节点选择 | 🇭🇰 香港200M | PROXY、DIRECT、各地区节点 |
| 🧱 DNS 防泄露 | REJECT | 节点选择、DIRECT |
| 🏡 美国家宽 | 🏡 家宽节点 | 🇺🇸 美国节点、节点选择、PROXY、DIRECT |
| 🇺🇸 美国服务 | 🇺🇸 美国节点 | 🏡 家宽节点、节点选择、PROXY、DIRECT |
| 📧 邮件服务 | PROXY | DIRECT、节点选择、日本节点、香港节点 |
| 🔍 谷歌服务 | 🇭🇰 香港200M | 🇺🇸 美国节点、🇯🇵 日本节点、🇭🇰 香港节点、节点选择、PROXY、DIRECT |
| 🤖 AI 服务 | 🇺🇸 美国节点 | 节点选择、PROXY、DIRECT |
| 🍎 苹果推送 | 🚀 节点选择 | PROXY、DIRECT |
| 🍏 苹果服务 | DIRECT | 节点选择、PROXY |
| 🏦 汇丰香港 | DIRECT | 🇭🇰 香港节点、节点选择、PROXY |
| 🏦 香港银行 | DIRECT | 香港节点、节点选择、PROXY |
| 📈 券商服务 | 🇭🇰 香港节点 | DIRECT、节点选择、PROXY |
| 🌍 非中国 | 🇭🇰 香港200M | PROXY、节点选择、DIRECT、日本节点 |
| 🐟 漏网之鱼 | 🇭🇰 香港200M | PROXY、节点选择、DIRECT、日本节点 |







## 规则集来源

- [blackmatrix7/ios_rule_script](https://github.com/blackmatrix7/ios_rule_script) — 主要规则集
- [iab0x00/ProxyRules](https://github.com/iab0x00/ProxyRules) — AI 服务补充规则
- `Mail.list` 收录 Apple、Gmail、Outlook、Yahoo、Yandex 的邮件协议端点
- `Apple.list` 基于 blackmatrix7 Apple 规则，并配套加载 `Apple_Domain.list`，补充 iCloud Photos / Apple CDN 直连域名
- `HK_Broker.list` 补充富途 / moomoo / 长桥 / 老虎 / 雪盈 / 盈透 / TradeUP / Schwab 证券域名及交易 IP 段
- `HSBC_HK.list` 与 `HK_Banks_Direct.list` 收录香港银行网站及 App 服务域名
- `US_Home.list` 收录美卡银行、AT&T/RedPocket Wi-Fi Calling、支付风控及 Telegram Web 家宽规则
- `US_Services.list` 收录 BFMR / BuyingGroup、美区信用/税务/券商及个人 Cloudflare Tunnel 代理域名

## Star History

[![Star History Chart](https://api.star-history.com/chart?repos=lingjingmaster/shadowrocket-rules&type=date&legend=top-left)](https://www.star-history.com/?repos=lingjingmaster%2Fshadowrocket-rules&type=date&legend=top-left)

## License

MIT
