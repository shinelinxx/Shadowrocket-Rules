import { readFileSync, writeFileSync } from "node:fs";
import { build } from "esbuild";
import { bundleOptions } from "./bundle-options.mjs";
import { renderShadowrocket, renderLoon, renderModule, renderQuanX, renderStash } from "./src/module.mjs";

const { version } = JSON.parse(readFileSync(new URL("./package.json", import.meta.url), "utf8"));
const scriptBase = "https://raw.githubusercontent.com/shinelinxx/Shadowrocket-Rules/refs/heads/main/Siri-LLM";
await build({ ...bundleOptions, logLevel: "info" });

// 发布日期固定，重复构建不会改动配置文件。
const options = { version, date: "2026-12-17 00:00:00", scriptBase };
const files = {
	"Siri.LLM.sgmodule": renderShadowrocket(options),
	"Siri.LLM.Surge.sgmodule": renderModule(options),
	"Siri.LLM.lpx": renderLoon(options),
	"Siri.LLM.quanx.conf": renderQuanX(options),
	"Siri.LLM.stoverride": renderStash(options),
};
for (const [file, text] of Object.entries(files)) writeFileSync(file, text);
