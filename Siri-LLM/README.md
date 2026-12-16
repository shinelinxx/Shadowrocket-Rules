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

密钥由脚本写入本机持久化存储。接管的提问、上下文及启用的图片或文稿可能发给所选模型服务商并产生费用。未识别或关闭接管的请求可能继续发往千问。小火箭的 request 和 response 脚本固定使用本仓库 b40a582 的配套版本，其他脚本从 main 分支的 Siri-LLM 目录加载。

## 版本与客户端

基于 baby 的 [Siri 大模型 1.6.2](https://github.com/githubdulong/Script/tree/2d06dee5c78f49ef870e6815dc32aab07ed6d19c/BabyBackup/siri-llm)，保留 [MIT 许可](./LICENSE) 和 [第三方声明](./NOTICE)。本分支移除了旧仓库的迁移弹窗。

- Shadowrocket 使用 [Siri.LLM.sgmodule](./Siri.LLM.sgmodule)。脚本采用 JSC。网页面板通过空请求体的 POST 和分片请求头传递设置，校验同源标记和令牌。Siri 回复由请求脚本暂存，响应脚本读取后清理，以避开 POST 回显。
- Surge 使用 [Siri.LLM.Surge.sgmodule](./Siri.LLM.Surge.sgmodule)，提供模块参数、网页设置和原生状态面板。
- 其他客户端可选 [Loon](./Siri.LLM.lpx)、[Quantumult X](./Siri.LLM.quanx.conf) 或 [Stash](./Siri.LLM.stoverride)。

每台设备只启用一份匹配当前客户端的模块。发布时请将配置和脚本一同更新到 main。

## 构建与验证

在 Siri-LLM 目录中使用 Node.js 20.3 以上版本，依次运行 `npm ci`、`npm run build`、`npm test`。构建会在模块同目录生成 request、account、image、panel、web 和各端配置。Shadowrocket 专用的 `SiriLLM.response.js` 是独立维护的回复桥接脚本。

自动测试使用本地模拟环境。真实样本对比需要另行提供测试文件，详见 [sample.compat.test.mjs](./test/sample.compat.test.mjs)。[e2e.mjs](./e2e.mjs) 会调用真实服务商，可能产生费用。升级后请在目标设备复测面板保存、Siri 问答和追问。
