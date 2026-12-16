# Siri 大模型 · Shadowrocket

适用于已能使用千问扩展的 Siri。先确认 iOS 设置里有「千问 → 反馈与申诉」，且 Siri 的问题能交给千问。模块无法开通 Apple 智能或添加千问入口。

[复制模块链接](https://raw.githubusercontent.com/shinelinxx/Shadowrocket-Rules/refs/heads/main/Siri-LLM/Siri.LLM.sgmodule)

1. 在 Shadowrocket 的「配置 → 模块」中点「+」，粘贴上面的链接，下载并启用。保留原主配置，停用其他拦截同一千问接口的模块。
2. 查看当前配置的 HTTPS 解密域名和其他已启用模块。只使用本机生成的 CA，在系统中安装并信任，开启 HTTPS 解密和脚本功能，重新连接。已有可用证书可复用。不要安装他人提供的根证书。
3. 从 iOS「设置 → 千问 → 反馈与申诉」打开设置面板。若仍显示千问网页、报证书错误或跳转失败，先检查脚本下载、解密和域名匹配，勿输入密钥。
4. 在面板「模型」选择服务商，填写可用模型和专用限额 API Key。自建中转请选择对应格式，核对 HTTPS 地址。测试连接后保存。默认未配置密钥，网页会员通常不含 API 用量。
5. 让 Siri 通过千问回答一道简单问题，再追问一次。在面板检查最近请求。按需关闭写作、视觉和账号显示。停用模块并重连可恢复原入口。停用不会自动删除已保存的密钥，必要时先在面板清除并在服务商处撤销。

## 范围和隐私

模块只追加 prod-yabuli.qianwen.com、oauth2-open.qianwen.com 和 yabuli-sh-prod.oss-cn-shanghai.aliyuncs.com 三个解密主机。原配置和其他模块的解密域名仍然生效。HTTPS 解密会让本机代理读取对应流量，请关闭请求内容抓包，勿分享根证书私钥、面板跳转链接或含密钥的日志。

密钥由脚本写入本机持久化存储。接管的提问、上下文及启用的图片或文稿可能发给所选模型服务商并产生费用。未识别或关闭接管的请求可能继续发往千问。脚本地址固定到上游提交，更新需重新审核版本。

## 版本与 Shadowrocket 适配说明

基于 baby 的 [Siri 大模型 1.6.2](https://github.com/githubdulong/Script/tree/e4f002ae48fc294ad190370ae8eb2d819dad1d7e/BabyBackup/siri-llm)（MIT，见 [LICENSE](./LICENSE) 与 [NOTICE](./NOTICE)），针对 Shadowrocket 的脚本引擎特性做了以下实机兼容适配：

1. **统一使用 `engine=jsc`**：避免默认 WebView 引擎在面板重定向时导致 Safari 页面崩溃。
2. **面板接口适配（`SiriLLM.web.js`）**：Shadowrocket 在 `http-request` + `requires-body=1` 处理带请求体的 `POST` 时会将响应体回显为请求体；已改为保留 `POST` + 同源校验 + `X-Siri-Token`，使用空 Body 并在分片 UTF-8 Base64 请求头（`X-Siri-Payload-*`）中传递参数。
3. **Siri 问答双阶段桥接（`SiriLLM.request.js` + `SiriLLM.response.js`）**：在 `http-request` 阶段完成大模型调用并将 SSE 回复暂存至本机持久化存储，清空原始请求体与认证头后转发至空路径 `/siri-llm-sr-bridge`，再在 `http-response` 阶段注入完整 SSE 回复并立即清理暂存，彻底绕过 Shadowrocket 的 `POST` 响应体回显问题。
4. 移除 Surge 专属 Panel 与模块参数，所有配置均在手机本地设置面板内完成，仓库不包含任何 API Key。详见[上游使用说明](https://github.com/githubdulong/Script/blob/e4f002ae48fc294ad190370ae8eb2d819dad1d7e/BabyBackup/siri-llm/docs/USAGE.md)。

### 验证状态
- ✅ iPhone 真机 + Shadowrocket：模块订阅更新、HTTPS 解密、设置面板打开/保存/刷新持久化、Siri 实际调用自定义大模型问答已实测通过。
- ⏳ 绘图、视觉智能、写作工具尚未真机逐项实测。
