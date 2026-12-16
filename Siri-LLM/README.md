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

## 版本与验证

基于 baby 的 [Siri 大模型 1.6.2](https://github.com/githubdulong/Script/tree/e4f002ae48fc294ad190370ae8eb2d819dad1d7e/BabyBackup/siri-llm)（MIT，见 LICENSE）。直接引用该版本的四份脚本，保留网页设置，移除 Surge 专属面板与参数。详见[上游使用说明](https://github.com/githubdulong/Script/blob/e4f002ae48fc294ad190370ae8eb2d819dad1d7e/BabyBackup/siri-llm/docs/USAGE.md)和[依赖声明](https://github.com/githubdulong/Script/blob/e4f002ae48fc294ad190370ae8eb2d819dad1d7e/BabyBackup/siri-llm/NOTICE)。

已用 Node.js 模拟 Shadowrocket 接口和模型响应，检查面板跳转、保存、未授权请求拒绝、问答、带上下文追问、账号信息和图片缺失响应。尚未验证 iOS 真机、真实模型、绘图、视觉和写作。
