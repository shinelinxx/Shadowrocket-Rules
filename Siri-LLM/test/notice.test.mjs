import assert from "node:assert/strict";
import { basename } from "node:path";
import { test } from "node:test";
import vm from "node:vm";
import { build } from "esbuild";
import { bundleOptions } from "../bundle-options.mjs";
import { ENTRY_PATH, OAUTH_HOST, SIRI_HOST } from "../src/constants.mjs";
import { siriBody } from "./helpers.mjs";
import { createLoon, createQuantumultX, createStash } from "./platform-env.mjs";
import { createSurge } from "./surge-env.mjs";

const { outputFiles } = await build({ ...bundleOptions, write: false, logLevel: "silent" });
const code = Object.fromEntries(outputFiles.map(file => [basename(file.path), file.text]));

const ACCOUNT = { url: `https://${OAUTH_HOST}/gateway/oauth2/me`, method: "GET" };
const HOOKS = {
	request: { url: `https://${SIRI_HOST}/v1/sessions/responses`, method: "POST", body: JSON.stringify(siriBody([{ type: "text", text: "嘿Siri你好" }])) },
	account: ACCOUNT,
	web: { url: `https://${OAUTH_HOST}${ENTRY_PATH}`, method: "GET" },
};
/** 在沙盒里跑一个打包文件，返回 $done 收到的参数 */
function run(env, hook, { url, method, body }) {
	env.done.length = 0;
	const timer = (fn, ms, ...args) => setTimeout(fn, ms, ...args).unref();
	const sandbox = { setTimeout: timer, clearTimeout, ...env.globals, console: { log() {} }, $request: { url, method, headers: {}, body } };
	vm.createContext(sandbox);
	vm.runInContext(code[`SiriLLM.${hook}.js`], sandbox, { filename: hook });
	return env.waitDone();
}

for (const make of [createSurge, createLoon, createQuantumultX, createStash]) {
	test(make.name + " 首次使用不弹上游迁移通知", async () => {
		for (const [hook, request] of Object.entries(HOOKS)) {
			const env = make();
			await run(env, hook, request);
			assert.equal(env.notifications.length, 0, hook);
			assert.equal(env.store.has("SiriLLMNotice"), false);
		}
	});
}
